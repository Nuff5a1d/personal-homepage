interface Env {
  /** 聚推客开放平台 API 秘钥（在 Cloudflare Pages 环境变量中配置，绝不写入代码） */
  JUTUIKE_APIKEY?: string;
  /** 聚推客推广位 SID，默认 68610763 */
  JUTUIKE_SID?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const DEFAULT_SID = '68610763';

const ALLOWED_ELE_CATEGORIES = new Set([
  '207', // 快餐便当
  '220', // 中式菜系
  '233', // 小吃/烧烤
  '239', // 甜点饮品
  '260', // 全球美食
  '1242', // 香锅火锅
]);

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const jsonResponse = (
  body: Record<string, unknown>,
  status = 200,
  cacheSeconds = 0
): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : 'no-store',
      ...CORS_HEADERS,
    },
  });

async function postForm(url: string, params: Record<string, string>): Promise<Record<string, unknown>> {
  const body = new URLSearchParams(params);
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
    },
    body: body.toString(),
  });
  return (await res.json()) as Record<string, unknown>;
}

async function getJson(url: string, params: Record<string, string>): Promise<Record<string, unknown>> {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${url}?${qs}`, { method: 'GET' });
  return (await res.json()) as Record<string, unknown>;
}

export const onRequestOptions = async (): Promise<Response> =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet = async ({ request, env }: PagesContext): Promise<Response> => {
  const url = new URL(request.url);
  const action = (url.searchParams.get('action') || 'health').trim();
  const apiKey = (env.JUTUIKE_APIKEY || '').trim();
  const sid = (env.JUTUIKE_SID || DEFAULT_SID).trim() || DEFAULT_SID;

  if (!apiKey) {
    return jsonResponse({
      ok: false,
      configured: false,
      reason: 'missing_apikey',
      message: 'Cloudflare Pages 环境变量尚未配置 JUTUIKE_APIKEY',
      items: [],
    });
  }

  try {
    // 1. 附近有券好店列表（淘宝闪购 / 饿了么 LBS 单店推广接口 /doc/113）
    if (action === 'nearby') {
      const lat = (url.searchParams.get('lat') || '').trim();
      const lng = (url.searchParams.get('lng') || '').trim();
      if (!lat || !lng || Number.isNaN(Number(lat)) || Number.isNaN(Number(lng))) {
        return jsonResponse({ ok: false, configured: true, message: '缺少有效经纬度参数', items: [] }, 400);
      }

      const rawPageSize = Number(url.searchParams.get('page_size') || '20');
      const pageSize = Math.min(20, Math.max(1, Number.isFinite(rawPageSize) ? Math.floor(rawPageSize) : 20));
      const category = (url.searchParams.get('category') || '').trim();
      const sessionId = (url.searchParams.get('session_id') || '').trim();

      const params: Record<string, string> = {
        apikey: apiKey,
        longitude: lng,
        latitude: lat,
        page_size: String(pageSize),
        sid,
      };
      if (category && ALLOWED_ELE_CATEGORIES.has(category)) {
        params.filter_first_categories = category;
      }
      if (sessionId) {
        params.session_id = sessionId;
      }

      const raw = await postForm('http://api.jutuike.com/ele/store_list', params);
      const data = (raw.data || {}) as Record<string, unknown>;
      const records = (data.records || {}) as Record<string, unknown>;
      const list = Array.isArray(records.store_promotion_dto)
        ? (records.store_promotion_dto as Record<string, unknown>[])
        : [];

      const items = list
        .map((it) => {
          const link = (it.link || {}) as Record<string, unknown>;
          return {
            shopId: String(it.shop_id || ''),
            title: String(it.title || '').trim(),
            logo: String(it.shop_logo || ''),
            sales: String(it.indistinct_monthly_sales || ''),
            appId: String(link.wx_appid || it.wx_appid || ''),
            path: String(link.wx_path || it.wx_path || ''),
          };
        })
        .filter((it) => it.shopId && it.title && it.appId && it.path);

      return jsonResponse(
        {
          ok: true,
          configured: true,
          sessionId: String(data.session_id || ''),
          items,
        },
        200,
        180
      );
    }

    // 2. 单店详情 / 叠加券查询（/doc/114）
    if (action === 'store') {
      const shopId = (url.searchParams.get('shop_id') || '').trim();
      if (!shopId) {
        return jsonResponse({ ok: false, configured: true, message: '缺少 shop_id' }, 400);
      }

      const raw = await postForm('http://api.jutuike.com/ele/store_promotion', {
        apikey: apiKey,
        shop_id: shopId,
        sid,
      });
      const data = (raw.data || {}) as Record<string, unknown>;
      const link = (data.link || {}) as Record<string, unknown>;
      const overlay = (data.overlay_coupon || null) as Record<string, unknown> | null;

      return jsonResponse(
        {
          ok: Boolean(link.wx_appid && link.wx_path),
          configured: true,
          shop: {
            shopId,
            title: String(data.title || ''),
            logo: String(data.shop_logo || ''),
            sales: String(data.indistinct_monthly_sales || ''),
            overlayAmount: overlay ? String(overlay.amount || '') : '',
            appId: String(link.wx_appid || data.wx_appid || ''),
            path: String(link.wx_path || data.wx_path || ''),
          },
        },
        200,
        120
      );
    }

    // 3. 美团动态精选券包列表（/doc/118）
    if (action === 'hot_packs') {
      const rawPage = Number(url.searchParams.get('page') || '1');
      const rawPageSize = Number(url.searchParams.get('page_size') || '8');
      const page = Math.max(1, Number.isFinite(rawPage) ? Math.floor(rawPage) : 1);
      const pageSize = Math.min(20, Math.max(1, Number.isFinite(rawPageSize) ? Math.floor(rawPageSize) : 8));

      const raw = await postForm('http://api.jutuike.com/Meituan/coupon_ad_list', {
        apikey: apiKey,
        page: String(page),
        pageSize: String(pageSize),
      });
      const data = (raw.data || {}) as Record<string, unknown>;
      const list = Array.isArray(data.data) ? (data.data as Record<string, unknown>[]) : [];

      const items = list
        .map((it) => ({
          couponId: String(it.coupon_id || ''),
          title: String(it.title || '').trim(),
          shortTitle: String(it.xcx_short_title || '').trim(),
          icon: String(it.icon || ''),
          activityDate: String(it.activity_date || ''),
        }))
        .filter((it) => it.couponId && it.title);

      return jsonResponse(
        {
          ok: true,
          configured: true,
          total: Number(data.total || items.length),
          items,
        },
        200,
        600
      );
    }

    // 4. 美团券包单条实时转链（/doc/3）
    if (action === 'pack_link') {
      const couponId = (url.searchParams.get('coupon_id') || '').trim();
      if (!couponId) {
        return jsonResponse({ ok: false, configured: true, message: '缺少 coupon_id' }, 400);
      }

      const raw = await getJson('http://api.jutuike.com/Meituan/act', {
        apikey: apiKey,
        type: '15',
        sid,
        actId: couponId,
      });
      const data = (raw.data || {}) as Record<string, unknown>;
      const weApp = (data.we_app_info || {}) as Record<string, unknown>;

      return jsonResponse(
        {
          ok: Boolean(weApp.app_id && weApp.page_path),
          configured: true,
          link: {
            appId: String(weApp.app_id || ''),
            path: String(weApp.page_path || ''),
            shortH5: String(data.short_h5 || data.h5 || ''),
          },
        },
        200,
        600
      );
    }

    return jsonResponse({
      ok: true,
      configured: true,
      actions: ['nearby', 'store', 'hot_packs', 'pack_link'],
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        configured: true,
        message: err instanceof Error ? err.message : '聚推客接口请求失败',
        items: [],
      },
      502
    );
  }
};
