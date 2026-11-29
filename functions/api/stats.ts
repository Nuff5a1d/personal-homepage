interface KVNamespaceLike {
  get(key: string, type?: 'text' | 'json'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  /** Cloudflare Pages KV 绑定，变量名填写 STATS_KV */
  STATS_KV?: KVNamespaceLike;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface DailyStat {
  visits: number;
  uniqueVisitors: number;
  downloads: number;
}

interface StoredStats {
  totalVisits: number;
  totalUniqueVisitors: number;
  totalDownloads: number;
  downloadsByVersion: Record<string, number>;
  daily: Record<string, DailyStat>;
  updatedAt: string;
}

interface TrackPayload {
  event?: 'visit' | 'download';
  version?: string;
  isNewVisitor?: boolean;
}

const STATS_KEY = 'kamisama_site_stats_v1';

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const getShanghaiDate = (): string => {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date()); // YYYY-MM-DD
};

const emptyStats = (): StoredStats => ({
  totalVisits: 0,
  totalUniqueVisitors: 0,
  totalDownloads: 0,
  downloadsByVersion: {},
  daily: {},
  updatedAt: new Date().toISOString(),
});

const loadStats = async (kv: KVNamespaceLike): Promise<StoredStats> => {
  try {
    const raw = (await kv.get(STATS_KEY, 'json')) as Partial<StoredStats> | null;
    if (!raw || typeof raw !== 'object') return emptyStats();
    return {
      totalVisits: Number(raw.totalVisits) || 0,
      totalUniqueVisitors: Number(raw.totalUniqueVisitors) || 0,
      totalDownloads: Number(raw.totalDownloads) || 0,
      downloadsByVersion:
        raw.downloadsByVersion && typeof raw.downloadsByVersion === 'object'
          ? raw.downloadsByVersion
          : {},
      daily: raw.daily && typeof raw.daily === 'object' ? raw.daily : {},
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
    };
  } catch {
    return emptyStats();
  }
};

const pruneDaily = (daily: Record<string, DailyStat>): Record<string, DailyStat> => {
  const keys = Object.keys(daily).sort();
  if (keys.length <= 30) return daily;
  const keep = keys.slice(-30);
  const next: Record<string, DailyStat> = {};
  for (const k of keep) {
    next[k] = daily[k];
  }
  return next;
};

const buildSummaryResponse = (stats: StoredStats, kvBound: boolean) => {
  const today = getShanghaiDate();
  const todayStat = stats.daily[today] || { visits: 0, uniqueVisitors: 0, downloads: 0 };

  // Build ordered last 7 days series (Shanghai date)
  const recentDays: Array<{
    date: string;
    label: string;
    visits: number;
    uniqueVisitors: number;
    downloads: number;
  }> = [];

  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400 * 1000);
    const dateKey = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(d);
    const rec = stats.daily[dateKey] || { visits: 0, uniqueVisitors: 0, downloads: 0 };
    recentDays.push({
      date: dateKey,
      label: dateKey.slice(5), // MM-DD
      visits: rec.visits,
      uniqueVisitors: rec.uniqueVisitors,
      downloads: rec.downloads,
    });
  }

  return jsonResponse({
    ok: true,
    kvBound,
    totalVisits: stats.totalVisits,
    totalUniqueVisitors: stats.totalUniqueVisitors,
    totalDownloads: stats.totalDownloads,
    todayVisits: todayStat.visits,
    todayUniqueVisitors: todayStat.uniqueVisitors,
    todayDownloads: todayStat.downloads,
    downloadsByVersion: stats.downloadsByVersion,
    recentDays,
    updatedAt: stats.updatedAt,
  });
};

export async function onRequestGet(context: PagesContext): Promise<Response> {
  if (!context.env.STATS_KV) {
    return buildSummaryResponse(emptyStats(), false);
  }
  const stats = await loadStats(context.env.STATS_KV);
  return buildSummaryResponse(stats, true);
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    let payload: TrackPayload = {};
    const text = await context.request.text();
    if (text) {
      payload = JSON.parse(text) as TrackPayload;
    }

    const event = payload.event;
    if (event !== 'visit' && event !== 'download') {
      return jsonResponse({ ok: false, error: 'Invalid event type' }, 400);
    }

    if (!context.env.STATS_KV) {
      return jsonResponse({ ok: true, kvBound: false, recorded: false });
    }

    const stats = await loadStats(context.env.STATS_KV);
    const today = getShanghaiDate();
    if (!stats.daily[today]) {
      stats.daily[today] = { visits: 0, uniqueVisitors: 0, downloads: 0 };
    }

    if (event === 'visit') {
      stats.totalVisits += 1;
      stats.daily[today].visits += 1;
      if (payload.isNewVisitor) {
        stats.totalUniqueVisitors += 1;
        stats.daily[today].uniqueVisitors += 1;
      }
    } else if (event === 'download') {
      const version = (payload.version || 'v1.5.1').trim().slice(0, 32);
      stats.totalDownloads += 1;
      stats.daily[today].downloads += 1;
      stats.downloadsByVersion[version] = (stats.downloadsByVersion[version] || 0) + 1;
    }

    stats.daily = pruneDaily(stats.daily);
    stats.updatedAt = new Date().toISOString();

    await context.env.STATS_KV.put(STATS_KEY, JSON.stringify(stats));

    return buildSummaryResponse(stats, true);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body' }, 400);
  }
}
