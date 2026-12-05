/**
 * 大千羊毛（界屿通卡）真实拉新裂变与饭搭子双向见面礼 API
 * 路由：https://kamisama.si/api/referral
 *
 * 需在 Cloudflare Pages -> Settings -> Bindings / Variables and Secrets 配置：
 *   1. KV Namespace 绑定：变量名 `REFERRAL_KV`（Cloudflare 免费额度 10万读/天，完全免费）
 *   2. Secret 加密环境变量：`WX_APPSECRET`（微信公众平台 -> 开发管理 -> 开发设置 -> AppSecret）
 *   3. 可选普通环境变量：`WX_APPID`（默认 wx6302a6d873a6e88f）
 *
 * 隐私与合规原则：
 *   - 绝不在代码或前端暴露 AppSecret；
 *   - 绝不存储微信明文 openid，仅使用服务端加盐 SHA-256 派生的 8 位短邀请码（uid）；
 *   - 每个真实微信号终身仅归因绑定一次邀请人，禁止自邀，防刷且真实可核验。
 */

interface KVNamespaceLike {
  get(key: string, type?: 'text' | 'json'): Promise<unknown>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  WX_APPID?: string;
  WX_APPSECRET?: string;
  REFERRAL_KV?: KVNamespaceLike;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface UserRecord {
  uid: string;
  createdAt: number;
  invitedBy: string;
  welcomeGiftClaimed: boolean;
  invitedUids: string[];
  worldKey: string;
  claimedCount: number;
  updatedAt: number;
}

const DEFAULT_APPID = 'wx6302a6d873a6e88f';
const MAX_BONUS_POINTS = 20;
const POINTS_PER_FRIEND = 2;
const WELCOME_BONUS_POINTS = 1;

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const jsonResponse = (body: Record<string, unknown>, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  });

const enc = new TextEncoder();

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(input));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function deriveUid(openid: string, secret: string): Promise<string> {
  const hash = await sha256Hex(`daqian_uid_v1:${secret}:${openid}`);
  // 转为易读的 8 位大写短码（不含 0/O/I/1）
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < 8; i += 1) {
    const byte = parseInt(hash.slice(i * 2, i * 2 + 2), 16);
    out += alphabet[byte % alphabet.length];
  }
  return out;
}

async function signToken(uid: string, secret: string): Promise<string> {
  const sig = (await hmacHex(secret, `daqian_tok_v1:${uid}`)).slice(0, 24);
  return `${uid}.${sig}`;
}

async function verifyToken(token: string, secret: string): Promise<string> {
  const raw = (token || '').trim();
  const parts = raw.split('.');
  if (parts.length !== 2) return '';
  const [uid, sig] = parts;
  if (!/^[A-Z0-9]{8}$/.test(uid) || !/^[a-f0-9]{24}$/.test(sig)) return '';
  const expected = (await hmacHex(secret, `daqian_tok_v1:${uid}`)).slice(0, 24);
  return sig === expected ? uid : '';
}

function sanitizeCode(code: unknown): string {
  const s = String(code || '').trim().toUpperCase();
  return /^[A-Z0-9]{8}$/.test(s) ? s : '';
}

async function exchangeWxCode(appId: string, secret: string, jsCode: string): Promise<string> {
  const qs = new URLSearchParams({
    appid: appId,
    secret,
    js_code: jsCode,
    grant_type: 'authorization_code',
  }).toString();
  const res = await fetch(`https://api.weixin.qq.com/sns/jscode2session?${qs}`, { method: 'GET' });
  const data = (await res.json()) as Record<string, unknown>;
  if (!data || typeof data.openid !== 'string' || !data.openid) {
    const errMsg = data && data.errmsg ? String(data.errmsg) : 'code2session failed';
    throw new Error(errMsg);
  }
  return data.openid;
}

async function getUser(kv: KVNamespaceLike, uid: string): Promise<UserRecord | null> {
  const raw = await kv.get(`u:${uid}`, 'json');
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<UserRecord>;
  return {
    uid,
    createdAt: Number(r.createdAt) || Date.now(),
    invitedBy: sanitizeCode(r.invitedBy),
    welcomeGiftClaimed: Boolean(r.welcomeGiftClaimed),
    invitedUids: Array.isArray(r.invitedUids)
      ? r.invitedUids.map((x) => sanitizeCode(x)).filter(Boolean)
      : [],
    worldKey: typeof r.worldKey === 'string' ? r.worldKey : 'pixel',
    claimedCount: Number(r.claimedCount) || 0,
    updatedAt: Number(r.updatedAt) || Date.now(),
  };
}

async function saveUser(kv: KVNamespaceLike, rec: UserRecord): Promise<void> {
  rec.updatedAt = Date.now();
  await kv.put(`u:${rec.uid}`, JSON.stringify(rec));
}

function buildUserPayload(rec: UserRecord, token: string): Record<string, unknown> {
  const inviteCount = rec.invitedUids.length;
  const inviteBonus = Math.min(MAX_BONUS_POINTS, inviteCount * POINTS_PER_FRIEND);
  const welcomeBonus = rec.invitedBy && rec.welcomeGiftClaimed ? WELCOME_BONUS_POINTS : 0;
  return {
    ok: true,
    configured: true,
    uid: rec.uid,
    token,
    inviteCount,
    inviteBonus,
    welcomeBonus,
    totalBonusPoints: inviteBonus + welcomeBonus,
    invitedBy: rec.invitedBy,
    welcomeGift: {
      available: Boolean(rec.invitedBy && !rec.welcomeGiftClaimed),
      claimed: Boolean(rec.invitedBy && rec.welcomeGiftClaimed),
      fromCode: rec.invitedBy,
      bonus: WELCOME_BONUS_POINTS,
    },
    milestones: {
      tier1: inviteCount >= 1,
      tier3: inviteCount >= 3,
      tier5: inviteCount >= 5,
    },
  };
}

export const onRequestOptions = async (): Promise<Response> =>
  new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet = async ({ request, env }: PagesContext): Promise<Response> => {
  const url = new URL(request.url);
  const action = (url.searchParams.get('action') || 'health').trim();
  const hasSecret = Boolean((env.WX_APPSECRET || '').trim());
  const hasKv = Boolean(env.REFERRAL_KV);

  if (action === 'health') {
    return jsonResponse({
      ok: true,
      configured: hasSecret && hasKv,
      hasSecret,
      hasKv,
      appId: (env.WX_APPID || DEFAULT_APPID).trim(),
    });
  }

  return jsonResponse({ ok: false, message: 'Use POST /api/referral' }, 405);
};

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  const appId = (env.WX_APPID || DEFAULT_APPID).trim() || DEFAULT_APPID;
  const secret = (env.WX_APPSECRET || '').trim();
  const kv = env.REFERRAL_KV;

  if (!secret || !kv) {
    const missing: string[] = [];
    if (!secret) missing.push('WX_APPSECRET');
    if (!kv) missing.push('REFERRAL_KV');
    return jsonResponse({
      ok: false,
      configured: false,
      missing,
      message: `Cloudflare Pages 尚未配置：${missing.join('、')}`,
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, configured: true, message: '无效 JSON 请求体' }, 400);
  }

  const action = String(body.action || 'sync').trim();
  const rawToken = String(body.token || '').trim();
  const jsCode = String(body.code || '').trim();
  const inviterCode = sanitizeCode(body.inviterCode);
  const worldKey = typeof body.worldKey === 'string' ? body.worldKey.slice(0, 16) : '';
  const claimedCount = Math.max(0, Math.floor(Number(body.claimedCount) || 0));

  try {
    let uid = await verifyToken(rawToken, secret);
    if (!uid) {
      if (!jsCode) {
        return jsonResponse({ ok: false, configured: true, message: '缺少 wx.login code 或有效 token' }, 400);
      }
      const openid = await exchangeWxCode(appId, secret, jsCode);
      uid = await deriveUid(openid, secret);
    }

    const token = await signToken(uid, secret);
    let user = await getUser(kv, uid);
    let dirty = false;

    if (!user) {
      user = {
        uid,
        createdAt: Date.now(),
        invitedBy: '',
        welcomeGiftClaimed: false,
        invitedUids: [],
        worldKey: worldKey || 'pixel',
        claimedCount,
        updatedAt: Date.now(),
      };
      dirty = true;
    }

    if (worldKey && user.worldKey !== worldKey) {
      user.worldKey = worldKey;
      dirty = true;
    }
    if (claimedCount > user.claimedCount) {
      user.claimedCount = claimedCount;
      dirty = true;
    }

    // 真实好友归因：终身仅绑定一次，严禁自邀
    if (inviterCode && inviterCode !== uid && !user.invitedBy) {
      let inviter = await getUser(kv, inviterCode);
      if (!inviter) {
        inviter = {
          uid: inviterCode,
          createdAt: Date.now(),
          invitedBy: '',
          welcomeGiftClaimed: false,
          invitedUids: [],
          worldKey: 'pixel',
          claimedCount: 0,
          updatedAt: Date.now(),
        };
      }
      if (!inviter.invitedUids.includes(uid)) {
        inviter.invitedUids.push(uid);
        await saveUser(kv, inviter);
      }
      user.invitedBy = inviterCode;
      dirty = true;
    }

    if (action === 'claim_welcome') {
      if (user.invitedBy && !user.welcomeGiftClaimed) {
        user.welcomeGiftClaimed = true;
        dirty = true;
      }
    }

    if (dirty) {
      await saveUser(kv, user);
    }

    return jsonResponse(buildUserPayload(user, token));
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'referral error';
    return jsonResponse({ ok: false, configured: true, message: msg }, 500);
  }
};
