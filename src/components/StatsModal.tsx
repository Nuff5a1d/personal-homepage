import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Download,
  Eye,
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
  initialStats?: SiteStatsData | null;
  onStatsLoaded?: (stats: SiteStatsData) => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialStats,
  onStatsLoaded,
}) => {
  const [stats, setStats] = useState<SiteStatsData | null>(initialStats ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useModalEffect(isOpen, onClose);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/stats', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed');
      const data = (await res.json()) as SiteStatsData;
      setStats(data);
      onStatsLoaded?.(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [onStatsLoaded]);

  useEffect(() => {
    if (isOpen) {
      fetchStats();
    }
  }, [isOpen, fetchStats]);

  if (!isOpen) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'zh' ? '主页访问与下载统计' : 'Homepage Analytics'}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/12 shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#0071E3]/12 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF] flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                {lang === 'zh' ? '数据看板 · 访问与下载统计' : 'Site & Download Analytics'}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                kamisama.si · {lang === 'zh' ? 'Cloudflare 边缘实时计数（免翻墙直链）' : 'Cloudflare Edge KV Telemetry'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchStats}
              disabled={loading}
              aria-label="Refresh stats"
              className="w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.15] transition-colors disabled:opacity-50"
              title={lang === 'zh' ? '刷新统计' : 'Refresh'}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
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

        {/* Setup Notice if KV not bound yet or local preview */}
        {(error || (stats && !stats.kvBound)) && (
          <div className="mb-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
            <div className="flex items-center gap-1.5 font-semibold mb-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>
                {error
                  ? lang === 'zh'
                    ? '当前处于本地预览环境，部署到 Cloudflare Pages 后即可实时统计'
                    : 'Stats API runs on Cloudflare Pages deployment'
                  : lang === 'zh'
                    ? '还差最后 1 步（20 秒）：在 Cloudflare Pages 绑定 STATS_KV 即可永久记录访问量与下载量'
                    : 'One quick step: bind a Cloudflare KV namespace named STATS_KV in Pages Settings'}
              </span>
            </div>
            {!error && (
              <ol className="list-decimal list-inside space-y-1 opacity-90">
                <li>
                  {lang === 'zh'
                    ? 'Cloudflare 左侧进入 Storage & Databases → KV → 新建命名空间（如 kamisama-stats）。'
                    : 'In Cloudflare Dashboard, go to Storage & Databases → KV → Create namespace (e.g. kamisama-stats).'}
                </li>
                <li>
                  {lang === 'zh'
                    ? '进入你的 Pages 项目 → Settings → Bindings → Add → 选 KV namespace，Variable name 填 STATS_KV，选刚建的命名空间保存。'
                    : 'Open your Pages project → Settings → Bindings → Add KV namespace with variable name STATS_KV.'}
                </li>
                <li>
                  {lang === 'zh'
                    ? '在 Deployments 里点一次 Retry deployment 重新部署生效，之后每次访问和下载都会自动累加。'
                    : 'Trigger one redeployment and all visits & downloads will persist automatically.'}
                </li>
              </ol>
            )}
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
              {stats?.totalVisits ?? 0}
            </div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
              {lang === 'zh' ? '今日' : 'Today'} +{stats?.todayVisits ?? 0}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
            <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <Users className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span>{lang === 'zh' ? '独立访客' : 'Visitors'}</span>
            </div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1D1D1F] dark:text-white mt-2">
              {stats?.totalUniqueVisitors ?? 0}
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
              {lang === 'zh' ? '今日' : 'Today'} +{stats?.todayUniqueVisitors ?? 0}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/[0.08] dark:bg-emerald-500/[0.1] border border-emerald-500/20">
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? '插件总下载' : 'Downloads'}</span>
            </div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-emerald-700 dark:text-emerald-300 mt-2">
              {stats?.totalDownloads ?? 0}
            </div>
            <div className="text-[11px] text-emerald-600/80 dark:text-emerald-400/90 mt-1 font-mono">
              {lang === 'zh' ? '今日' : 'Today'} +{stats?.todayDownloads ?? 0}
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
        {stats && stats.recentDays.length > 0 && (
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

        <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-zinc-400">
          <span>
            {lang === 'zh'
              ? '快捷打开：按 ⌘K 搜「统计」或访问 kamisama.si/?stats=1'
              : 'Shortcut: Press ⌘K or visit kamisama.si/?stats=1'}
          </span>
          <span className="font-mono">Asia/Shanghai</span>
        </div>
      </div>
    </div>
  );
};
