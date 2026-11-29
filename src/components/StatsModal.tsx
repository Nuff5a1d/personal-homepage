import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Download,
  Eye,
  Lock,
  LogOut,
  RefreshCw,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { Lang } from '../data/profile';
import { useModalEffect } from '../hooks/useModalEffect';

export interface SiteStatsData {
  ok: boolean;
  kvBound: boolean;
  totalVisits: number;
  totalUniqueVisitors: number;
  totalDownloads: number;
  todayVisits: number;
  todayUniqueVisitors: number;
  todayDownloads: number;
  downloadsByVersion: Record<string, number>;
  recentDays: Array<{
    date: string;
    label: string;
    visits: number;
    uniqueVisitors: number;
    downloads: number;
  }>;
  updatedAt?: string;
}

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  initialKey?: string;
}

const ADMIN_KEY_STORAGE = 'kamisama_stats_admin_key_v1';

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialKey = '',
}) => {
  const [adminKey, setAdminKey] = useState<string>(() => {
    if (initialKey) return initialKey;
    try {
      return localStorage.getItem(ADMIN_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  });
  const [inputKey, setInputKey] = useState(adminKey);
  const [stats, setStats] = useState<SiteStatsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);
  const [networkError, setNetworkError] = useState(false);

  useModalEffect(isOpen, onClose);

  const fetchStats = useCallback(async (keyToUse: string) => {
    const trimmed = keyToUse.trim();
    if (!trimmed) {
      setStats(null);
      setUnauthorized(false);
      return;
    }

    setLoading(true);
    setUnauthorized(false);
    setNetworkError(false);

    try {
      const res = await fetch('/api/stats', {
        cache: 'no-store',
        headers: { 'X-Stats-Key': trimmed },
      });
      if (res.status === 401) {
        setStats(null);
        setUnauthorized(true);
        try {
          localStorage.removeItem(ADMIN_KEY_STORAGE);
        } catch {
          // ignore
        }
        return;
      }
      if (!res.ok) throw new Error('Failed');
      const data = (await res.json()) as SiteStatsData;
      setStats(data);
      setAdminKey(trimmed);
      try {
        localStorage.setItem(ADMIN_KEY_STORAGE, trimmed);
      } catch {
        // ignore
      }
    } catch {
      setNetworkError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && adminKey) {
      fetchStats(adminKey);
    }
  }, [isOpen, adminKey, fetchStats]);

  if (!isOpen) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStats(inputKey);
  };

  const handleLock = () => {
    setStats(null);
    setAdminKey('');
    setInputKey('');
    setUnauthorized(false);
    try {
      localStorage.removeItem(ADMIN_KEY_STORAGE);
    } catch {
      // ignore
    }
  };

  const conversionRate =
    stats && stats.totalVisits > 0
      ? ((stats.totalDownloads / stats.totalVisits) * 100).toFixed(1)
      : '0.0';

  const maxDailyVisits = Math.max(
    1,
    ...(stats?.recentDays.map((d) => Math.max(d.visits, d.downloads)) ?? [1])
  );

  const versionEntries = Object.entries(stats?.downloadsByVersion ?? {}).sort(
    (a, b) => b[1] - a[1]
  );

  const isLocked = !stats;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'zh' ? '私密数据看板' : 'Private Analytics'}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/12 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#0071E3]/12 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF] flex items-center justify-center">
              {isLocked ? <Lock className="w-4 h-4" /> : <BarChart3 className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                {lang === 'zh' ? '作者私密数据看板' : 'Owner Private Analytics'}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                kamisama.si · {lang === 'zh' ? '仅站长可见 · 访客无任何入口' : 'Owner Only · Hidden from Visitors'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isLocked && (
              <>
                <button
                  type="button"
                  onClick={() => fetchStats(adminKey)}
                  disabled={loading}
                  aria-label="Refresh stats"
                  className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.15] transition-colors disabled:opacity-50"
                  title={lang === 'zh' ? '刷新统计' : 'Refresh'}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={handleLock}
                  aria-label="Lock dashboard"
                  className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.15] transition-colors"
                  title={lang === 'zh' ? '清除本机暗号并锁定' : 'Lock'}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.15] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Locked Passcode Gate */}
        {isLocked ? (
          <form onSubmit={handleUnlock} className="py-6 max-w-sm mx-auto text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center mx-auto text-zinc-500 dark:text-zinc-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-[#1D1D1F] dark:text-white">
                {lang === 'zh' ? '输入管理员暗号解锁' : 'Enter Admin Passcode'}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {lang === 'zh'
                  ? '验证通过后本机自动记住，普通访客无法查看任何数据。'
                  : 'Remembered on this browser once unlocked. Visitors cannot access stats.'}
              </p>
            </div>

            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder={lang === 'zh' ? '请输入管理员暗号' : 'Passcode'}
              autoFocus
              className="w-full px-4 py-3 rounded-2xl text-sm text-center font-mono bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.1] text-[#1D1D1F] dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]/40 dark:focus:ring-[#2997FF]/40"
            />

            {unauthorized && (
              <p className="text-xs text-rose-500">
                {lang === 'zh' ? '暗号不正确，请重试' : 'Invalid passcode'}
              </p>
            )}
            {networkError && (
              <p className="text-xs text-amber-500">
                {lang === 'zh'
                  ? '无法连接 /api/stats（请在线上 kamisama.si 环境查看）'
                  : 'Could not reach /api/stats'}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !inputKey.trim()}
              className="w-full px-5 py-2.5 rounded-full text-sm font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white disabled:opacity-50 transition-all"
            >
              {loading
                ? lang === 'zh'
                  ? '验证中...'
                  : 'Verifying...'
                : lang === 'zh'
                  ? '解锁查看统计'
                  : 'Unlock Dashboard'}
            </button>
          </form>
        ) : (
          <>
            {!stats.kvBound && (
              <div className="mb-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs leading-relaxed text-amber-800 dark:text-amber-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'zh'
                    ? '尚未检测到 STATS_KV 绑定，请在 Cloudflare Pages Settings → Bindings 添加变量名 STATS_KV 后重新部署。'
                    : 'STATS_KV binding not detected yet. Bind STATS_KV in Cloudflare Pages Settings and redeploy.'}
                </span>
              </div>
            )}

            {/* 4 Core Metric Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Eye className="w-3.5 h-3.5 text-[#0071E3] dark:text-[#2997FF]" />
                  <span>{lang === 'zh' ? '总访问量' : 'Total Views'}</span>
                </div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-[#1D1D1F] dark:text-white mt-2">
                  {stats.totalVisits}
                </div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                  {lang === 'zh' ? '今日' : 'Today'} +{stats.todayVisits}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <Users className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                  <span>{lang === 'zh' ? '独立访客' : 'Visitors'}</span>
                </div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-[#1D1D1F] dark:text-white mt-2">
                  {stats.totalUniqueVisitors}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
                  {lang === 'zh' ? '今日' : 'Today'} +{stats.todayUniqueVisitors}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/[0.08] dark:bg-emerald-500/[0.1] border border-emerald-500/20">
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '插件总下载' : 'Downloads'}</span>
                </div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-emerald-700 dark:text-emerald-300 mt-2">
                  {stats.totalDownloads}
                </div>
                <div className="text-[11px] text-emerald-600/80 dark:text-emerald-400/90 mt-1 font-mono">
                  {lang === 'zh' ? '今日' : 'Today'} +{stats.todayDownloads}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <TrendingUp className="w-3.5 h-3.5 text-fuchsia-500 dark:text-fuchsia-400" />
                  <span>{lang === 'zh' ? '下载转化' : 'Conv. Rate'}</span>
                </div>
                <div className="text-2xl font-semibold font-mono tabular-nums text-[#1D1D1F] dark:text-white mt-2">
                  {conversionRate}%
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                  {lang === 'zh' ? '下载 / 访问' : 'DL / Views'}
                </div>
              </div>
            </div>

            {/* 7-Day Trend Bar Chart */}
            {stats.recentDays.length > 0 && (
              <div className="mt-6 p-5 rounded-2xl bg-black/[0.025] dark:bg-white/[0.035] border border-black/[0.05] dark:border-white/[0.07]">
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="font-medium text-[#1D1D1F] dark:text-white">
                    {lang === 'zh' ? '近 7 天访问 & 插件下载趋势' : 'Last 7 Days Trend'}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#0071E3] dark:bg-[#2997FF]" />
                      {lang === 'zh' ? '访问' : 'Views'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      {lang === 'zh' ? '下载' : 'Downloads'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                  {stats.recentDays.map((day) => {
                    const vPct = Math.max(4, Math.round((day.visits / maxDailyVisits) * 100));
                    const dPct = Math.max(
                      day.downloads > 0 ? 8 : 2,
                      Math.round((day.downloads / maxDailyVisits) * 100)
                    );
                    return (
                      <div key={day.date} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="flex items-end gap-1 h-20 w-full justify-center">
                          <div
                            className="w-2.5 rounded-t-md bg-[#0071E3]/80 dark:bg-[#2997FF]/85 transition-all"
                            style={{ height: `${vPct}%` }}
                            title={`${day.date} 访问: ${day.visits}`}
                          />
                          <div
                            className="w-2.5 rounded-t-md bg-emerald-500/85 transition-all"
                            style={{ height: `${dPct}%` }}
                            title={`${day.date} 下载: ${day.downloads}`}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400">{day.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Per-Version Download Breakdown */}
            {versionEntries.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-zinc-400">
                  {lang === 'zh' ? '按版本下载：' : 'By version:'}
                </span>
                {versionEntries.map(([ver, count]) => (
                  <span
                    key={ver}
                    className="px-2.5 py-1 rounded-full font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20"
                  >
                    {ver} · {count}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
