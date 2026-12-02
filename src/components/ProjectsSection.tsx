import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BellRing,
  Check,
  Copy,
  Disc3,
  Download,
  Pause,
  Play,
  Sparkles,
  Terminal,
  Ticket,
  Workflow,
  X,
} from 'lucide-react';
import {
  Lang,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  UI_TEXT,
} from '../data/profile';
import { useModalEffect } from '../hooks/useModalEffect';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  lang: Lang;
  onTrackDownload?: (version: string) => void;
  onCopy?: (text: string, feedback: string) => void;
}

const ROI_STREAM = [4.56, 4.63, 4.59, 4.68, 4.64, 4.74, 4.67, 4.81, 4.72, 4.86, 4.79, 4.91];

const RoiMiniPreview: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [history, setHistory] = useState<number[]>([4.56, 4.63, 4.59, 4.68, 4.64, 4.74, 4.67, 4.78]);
  const [delta, setDelta] = useState('+0.11');

  useEffect(() => {
    let cursor = 7;
    const timer = setInterval(() => {
      cursor = (cursor + 1) % ROI_STREAM.length;
      const next = ROI_STREAM[cursor];
      setHistory((prev) => {
        const last = prev[prev.length - 1];
        const diff = next - last;
        setDelta(`${diff >= 0 ? '+' : ''}${diff.toFixed(2)}`);
        return [...prev.slice(1), next];
      });
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const currentRoi = history[history.length - 1];
  const isPositive = delta.startsWith('+');

  const { linePath, areaPath, lastPoint } = useMemo(() => {
    const min = Math.min(...history) - 0.06;
    const max = Math.max(...history) + 0.06;
    const span = Math.max(0.1, max - min);
    const width = 96;
    const height = 28;
    const padX = 2;
    const padY = 3;

    const points = history.map((val, idx) => {
      const x = padX + (idx / (history.length - 1)) * width;
      const y = padY + (1 - (val - min) / span) * height;
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    });

    // Smooth quadratic curve path
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const midX = Number(((prev.x + curr.x) / 2).toFixed(1));
      const midY = Number(((prev.y + curr.y) / 2).toFixed(1));
      d += ` Q ${prev.x} ${prev.y}, ${midX} ${midY}`;
    }
    const last = points[points.length - 1];
    d += ` T ${last.x} ${last.y}`;

    const area = `${d} L ${last.x} 34 L ${points[0].x} 34 Z`;
    return { linePath: d, areaPath: area, lastPoint: last };
  }, [history]);

  return (
    <div className="mt-5 p-4 rounded-2xl bg-zinc-950 text-white border border-white/10 shadow-inner">
      <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-2">
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {lang === 'zh' ? '秒级监控中' : 'Live Guard'}
        </span>
        <span className="font-mono text-zinc-500">v1.4.0</span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-[11px] text-zinc-400">
            {lang === 'zh' ? '综合营销 ROI' : 'Overall ROI'}
          </div>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums tracking-tight text-white">
              {currentRoi.toFixed(2)}
            </span>
            <span
              className={[
                'text-xs font-mono font-medium px-1.5 py-0.5 rounded-md transition-colors',
                isPositive
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-amber-500/15 text-amber-300',
              ].join(' ')}
            >
              {delta}
            </span>
          </div>
        </div>

        <svg viewBox="0 0 102 36" className="w-24 h-9 overflow-visible shrink-0">
          <defs>
            <linearGradient id="roiLineLive" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2997FF" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
            <linearGradient id="roiAreaLive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#roiAreaLive)" />
          <path
            d={linePath}
            fill="none"
            stroke="url(#roiLineLive)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="6"
            fill="#34D399"
            opacity="0.22"
            className="animate-ping"
          />
          <circle cx={lastPoint.x} cy={lastPoint.y} r="3" fill="#34D399" />
        </svg>
      </div>

      <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center gap-1.5 text-[10px] text-zinc-400 truncate">
        <BellRing className="w-3 h-3 text-[#2997FF] shrink-0" />
        <span className="truncate">
          {lang === 'zh' ? '企微 · PushPlus · 飞书 · 钉钉 · Bark' : 'WeCom · PushPlus · Feishu · Bark'}
        </span>
      </div>
    </div>
  );
};

const MusicMiniPreview: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [playing, setPlaying] = useState(true);
  const [seconds, setSeconds] = useState(84);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setSeconds((prev) => (prev >= 214 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const timeFormatted = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(
    seconds % 60
  ).padStart(2, '0')}`;

  return (
    <div className="mt-5 p-4 rounded-2xl bg-gradient-to-br from-[#161324] via-[#12121a] to-[#0b1322] text-white border border-white/10">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Pause preview' : 'Play preview'}
            title={playing ? (lang === 'zh' ? '暂停预览' : 'Pause') : lang === 'zh' ? '播放预览' : 'Play'}
            className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 via-purple-500 to-sky-400 flex items-center justify-center shadow-lg shrink-0 hover:scale-105 active:scale-95 transition-transform"
          >
            <Disc3
              className={[
                'w-5 h-5 text-white',
                playing ? 'animate-spin [animation-duration:7s]' : 'opacity-80',
              ].join(' ')}
            />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-zinc-950 border border-white/25 flex items-center justify-center">
              {playing ? (
                <Pause className="w-2.5 h-2.5 text-white" />
              ) : (
                <Play className="w-2.5 h-2.5 text-white ml-0.5" />
              )}
            </span>
          </button>
          <div className="min-w-0">
            <div className="text-xs font-medium text-white truncate">
              {lang === 'zh' ? '用代码画 MV · 个人爱好' : 'Code-Drawn MV · Hobby'}
            </div>
            <div className="text-[11px] font-mono text-zinc-400 mt-0.5 truncate">
              {playing ? `${timeFormatted} / 03:34` : lang === 'zh' ? '已暂停 · 点击播放' : 'Paused'}
            </div>
          </div>
        </div>

        <div className="flex items-end gap-1 h-5 shrink-0 px-0.5" aria-hidden="true">
          <span
            className={[
              'w-1 rounded-full origin-bottom bg-fuchsia-400 transition-all',
              playing ? 'h-full animate-equalizer-1' : 'h-1.5 opacity-40',
            ].join(' ')}
          />
          <span
            className={[
              'w-1 rounded-full origin-bottom bg-purple-400 transition-all',
              playing ? 'h-full animate-equalizer-2' : 'h-2.5 opacity-40',
            ].join(' ')}
          />
          <span
            className={[
              'w-1 rounded-full origin-bottom bg-sky-400 transition-all',
              playing ? 'h-full animate-equalizer-3' : 'h-2 opacity-40',
            ].join(' ')}
          />
          <span
            className={[
              'w-1 rounded-full origin-bottom bg-indigo-400 transition-all',
              playing ? 'h-full animate-equalizer-4' : 'h-1.5 opacity-40',
            ].join(' ')}
          />
        </div>
      </div>
    </div>
  );
};

const PipelineMiniPreview: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [activeStep, setActiveStep] = useState(0);
  const steps =
    lang === 'zh'
      ? ['选品', 'AI 文案', '自动上架']
      : ['Source', 'AI Copy', 'Auto-List'];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08]">
      <div className="flex items-center justify-between gap-1 text-[11px] font-medium">
        {steps.map((step, i) => {
          const isActive = i === activeStep;
          return (
            <React.Fragment key={step}>
              <span
                className={[
                  'px-2.5 py-1 rounded-lg border transition-all duration-300 truncate',
                  isActive
                    ? 'bg-[#0071E3] dark:bg-[#2997FF] text-white dark:text-zinc-950 border-transparent shadow-sm scale-[1.03]'
                    : 'bg-white dark:bg-zinc-900 border-black/[0.06] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300',
                ].join(' ')}
              >
                {step}
              </span>
              {i < steps.length - 1 && (
                <span
                  className={[
                    'shrink-0 transition-colors duration-300',
                    i === activeStep
                      ? 'text-[#0071E3] dark:text-[#2997FF]'
                      : 'text-zinc-400 dark:text-zinc-600',
                  ].join(' ')}
                >
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const IDEA_PROMPTS = {
  zh: ['blog.csdn.net/qq_44106261', '旧日技术笔记 · 存档', '很久没更新 · 留作纪念'],
  en: ['blog.csdn.net/qq_44106261', 'Early Dev Notes · Archive', 'Time Capsule Link'],
};

const IdeaLabMiniPreview: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [idx, setIdx] = useState(0);
  const prompts = IDEA_PROMPTS[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % prompts.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [prompts.length]);

  return (
    <div className="mt-5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-between gap-2 text-xs">
      <span className="inline-flex items-center gap-2 min-w-0 font-mono text-[11px] text-zinc-600 dark:text-zinc-300 truncate">
        <Terminal className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400 shrink-0" />
        <span className="truncate">{prompts[idx]}</span>
        <span className="w-1.5 h-3.5 bg-purple-500 dark:bg-purple-400 animate-pulse shrink-0" />
      </span>
      <span className="font-mono text-[11px] text-purple-500 dark:text-purple-400 shrink-0">
        CSDN
      </span>
    </div>
  );
};

const COUPON_PICKS = {
  zh: [
    { food: '脆皮烧鸭饭', deal: '美团天天神券' },
    { food: '麻辣香锅加肥牛', deal: '饿了么大额券' },
    { food: '黑椒牛柳意面', deal: '京东外卖餐补' },
    { food: '生椰拿铁 + 贝果', deal: '瑞幸直点特惠' },
    { food: '香辣鸡腿堡套餐', deal: '肯德基 5 折起' },
  ],
  en: [
    { food: 'Roast Duck Bowl', deal: 'Meituan Daily' },
    { food: 'Spicy Beef Pot', deal: 'Ele.me Voucher' },
    { food: 'Pepper Beef Pasta', deal: 'JD Delivery' },
    { food: 'Coconut Latte', deal: 'Luckin Direct' },
    { food: 'Spicy Burger Set', deal: 'KFC 50% Off' },
  ],
};

const MiniProgramPreview: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [pickIdx, setPickIdx] = useState(0);
  const [coins, setCoins] = useState(2);
  const [spinning, setSpinning] = useState(false);
  const picks = COUPON_PICKS[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setPickIdx((prev) => (prev + 1) % picks.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [picks.length]);

  const handleQuickSpin = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (spinning) return;
    setSpinning(true);
    setPickIdx((prev) => (prev + 1) % picks.length);
    setCoins((prev) => (prev >= 5 ? 1 : prev + 1));
    window.setTimeout(() => setSpinning(false), 320);
  };

  const current = picks[pickIdx];
  const isSuper = coins === 5;

  return (
    <div className="mt-5 p-4 rounded-2xl bg-gradient-to-br from-[#1f1708] via-[#171412] to-[#121215] text-white border border-amber-400/20 shadow-inner">
      <div className="flex items-center justify-between gap-2 text-[11px] text-amber-200/80 mb-2.5">
        <span className="inline-flex items-center gap-1.5 font-medium text-sky-300 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shrink-0" />
          <span className="truncate">
            {lang === 'zh' ? '已提审 · 预计 2–3 天上线' : 'In Review · ~2–3 Days'}
          </span>
        </span>
        <button
          type="button"
          onClick={handleQuickSpin}
          className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 border border-amber-400/25 transition-colors shrink-0"
          title={lang === 'zh' ? '顶一下切换神券与菜单' : 'Bump coin & spin meal'}
        >
          {spinning ? '+1' : lang === 'zh' ? '顶一下' : 'Bump'}
        </button>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10px] text-zinc-400">
            {lang === 'zh' ? '今天吃啥 · 80 道菜三形态' : 'Meal Picker · 80 Dishes'}
          </div>
          <div className="text-sm font-semibold text-white truncate mt-0.5">
            {current.food}
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 shrink-0 shadow-sm">
          {current.deal}
        </span>
      </div>

      <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[10px] text-zinc-400">
        <span className="truncate">
          {lang === 'zh' ? '23 全平台神券 · 随系统深浅色' : '23 Deals · OS Theme Sync'}
        </span>
        <span
          className="inline-flex items-center gap-1 shrink-0 font-mono"
          title={lang === 'zh' ? '满 5 颗触发像素羊吃蘑菇彩蛋' : '5 coins unlock Super Mushroom'}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={[
                'w-2 h-2 rounded-[2px] transition-all duration-200',
                n <= coins
                  ? isSuper
                    ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]'
                    : 'bg-amber-400'
                  : 'bg-white/15',
              ].join(' ')}
            />
          ))}
        </span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  onTrackDownload,
  onCopy,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inlineVideoPlaying, setInlineVideoPlaying] = useState(false);

  const tutorialProject = useMemo(
    () => PROFILE.projects.find((p) => Boolean(p.videoUrl)),
    []
  );

  const closeProject = useCallback(() => setSelectedProject(null), []);
  useModalEffect(Boolean(selectedProject), closeProject);

  const categories: ProjectCategory[] = ['all', 'tool', 'creative', 'automation'];
  const filteredProjects =
    activeCategory === 'all'
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === activeCategory);

  const statusStyles: Record<ProjectItem['status'], string> = {
    live: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    reviewing: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/20',
    building: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/20',
    exploring: 'bg-purple-500/12 text-purple-700 dark:text-purple-300 border-purple-500/20',
  };

  const renderIcon = (visualType: ProjectItem['visualType']) => {
    switch (visualType) {
      case 'roi':
        return <Activity className="w-5 h-5 text-[#0071E3] dark:text-[#2997FF]" />;
      case 'miniprogram':
        return <Ticket className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'music':
        return <Play className="w-5 h-5 text-fuchsia-500 dark:text-fuchsia-400" />;
      case 'pipeline':
        return <Workflow className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
      case 'lab':
        return <Sparkles className="w-5 h-5 text-purple-500 dark:text-purple-400" />;
    }
  };

  const gridClass =
    filteredProjects.length === 1
      ? 'grid-cols-1 lg:grid-cols-2'
      : filteredProjects.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : filteredProjects.length === 3
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4';

  return (
    <section id="projects" className="scroll-mt-24 pt-14 sm:pt-18">
      {/* Clean Section Header */}
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-white">
            {lang === 'zh' ? '精选作品' : 'Selected Work'}
          </h2>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] self-start overflow-x-auto no-scrollbar max-w-full">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={[
                    'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap',
                    active
                      ? 'bg-white dark:bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white',
                  ].join(' ')}
                >
                  {UI_TEXT.projects.filters[cat][lang]}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Panoramic Full-Width Bento Grid */}
      <div className={`grid ${gridClass} gap-5 lg:gap-6`}>
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.id} delayMs={idx * 65} className="h-full">
            <BentoCard
              interactive
              onClick={() => setSelectedProject(project)}
              className="p-6 h-full flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] flex items-center justify-center">
                    {renderIcon(project.visualType)}
                  </div>

                  <span
                    className={[
                      'inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border',
                      statusStyles[project.status],
                    ].join(' ')}
                  >
                    {UI_TEXT.projects.status[project.status][lang]}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
                  {project.title[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-3">
                  {project.summary[lang]}
                </p>

                {/* Embedded dynamic micro previews */}
                {project.visualType === 'roi' && <RoiMiniPreview lang={lang} />}
                {project.visualType === 'miniprogram' && <MiniProgramPreview lang={lang} />}
                {project.visualType === 'music' && <MusicMiniPreview lang={lang} />}
                {project.visualType === 'pipeline' && <PipelineMiniPreview lang={lang} />}
                {project.visualType === 'lab' && <IdeaLabMiniPreview lang={lang} />}
              </div>

              {/* Clean Footer CTA */}
              <div className="mt-5 pt-4 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-xs gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-zinc-400 dark:text-zinc-500">
                    {project.version}
                  </span>
                  {project.downloadUrl && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      <Download className="w-2.5 h-2.5" />
                      {lang === 'zh' ? '直链下载' : 'Direct ZIP'}
                    </span>
                  )}
                  {project.visualType === 'miniprogram' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                      {lang === 'zh' ? '微信小程序' : 'Mini Program'}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 font-medium text-[#0071E3] dark:text-[#2997FF] shrink-0">
                  {UI_TEXT.projects.viewDetail[lang]}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </BentoCard>
          </Reveal>
        ))}
      </div>

      {/* Featured Video Tutorial Showcase Card */}
      {tutorialProject && tutorialProject.videoUrl && (
        <Reveal delayMs={120} className="mt-5 lg:mt-6">
          <BentoCard className="p-5 sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left 16:9 Video Player (7 cols) */}
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-zinc-950 border border-black/10 dark:border-white/10 shadow-xl aspect-video group/video">
                {inlineVideoPlaying ? (
                  <video
                    src={tutorialProject.videoUrl}
                    poster={tutorialProject.videoPoster}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setInlineVideoPlaying(true)}
                    className="relative w-full h-full block text-left focus:outline-none"
                    aria-label={
                      tutorialProject.videoTitle?.[lang] ||
                      (lang === 'zh' ? '播放安装配置视频教程' : 'Play setup video tutorial')
                    }
                  >
                    <img
                      src={tutorialProject.videoPoster}
                      alt={tutorialProject.videoTitle?.[lang] || 'Tutorial preview'}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/video:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

                    {/* Center Apple Frosted Play Button */}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-white/90 dark:bg-white/90 text-[#1D1D1F] shadow-[0_12px_40px_rgba(0,0,0,0.45)] flex items-center justify-center transition-transform duration-300 group-hover/video:scale-110 active:scale-95">
                        <Play className="w-7 h-7 fill-current ml-1" />
                      </span>
                    </span>

                    {/* Bottom overlay pill */}
                    <span className="absolute left-3.5 bottom-3.5 sm:left-4 sm:bottom-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-black/60 text-white backdrop-blur-xl border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{lang === 'zh' ? '1080p 高清 · 点击播放' : '1080p Direct Play'}</span>
                      {tutorialProject.videoDuration && (
                        <span className="font-mono text-white/75">{tutorialProject.videoDuration}</span>
                      )}
                    </span>
                  </button>
                )}
              </div>

              {/* Right Editorial Guide Info (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF] border border-[#0071E3]/15 dark:border-[#2997FF]/20">
                      <Play className="w-3 h-3 fill-current" />
                      {lang === 'zh' ? '保姆级视频教程' : 'Video Walkthrough'}
                    </span>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      {tutorialProject.version} · {tutorialProject.videoDuration || '01:45'}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white">
                    {tutorialProject.videoTitle?.[lang] ||
                      (lang === 'zh' ? '1 分钟安装配置保姆教程' : '1-Min Install & Setup Tutorial')}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mt-2.5">
                    {lang === 'zh'
                      ? '很多群友问「全链路千川 v1.3.4」怎么装、参数怎么配——录了一条 1 分多钟从零跑通的实操演示，站内免登录直接看 1080p 高清版。'
                      : 'A crisp step-by-step 1080p walkthrough covering unzipping, Chrome Developer Mode, live monitoring setup, and 5-channel alerts.'}
                  </p>

                  {/* 4-Step Chapter Pills */}
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {(lang === 'zh'
                      ? [
                          { step: '01', label: '解压安装包' },
                          { step: '02', label: '开启开发者模式' },
                          { step: '03', label: '参数配置并开跑' },
                          { step: '04', label: '手机推送 & AI' },
                        ]
                      : [
                          { step: '01', label: 'Unzip Package' },
                          { step: '02', label: 'Developer Mode' },
                          { step: '03', label: 'Configure & Run' },
                          { step: '04', label: 'Push & AI Sync' },
                        ]
                    ).map((ch) => (
                      <div
                        key={ch.step}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] text-xs"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[#0071E3] dark:text-[#2997FF]">
                          {ch.step}
                        </span>
                        <span className="text-zinc-700 dark:text-zinc-200 truncate">{ch.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {!inlineVideoPlaying && (
                    <button
                      type="button"
                      onClick={() => setInlineVideoPlaying(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white active:scale-[0.98] transition-all shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{lang === 'zh' ? '立即观看教程' : 'Watch Now'}</span>
                    </button>
                  )}

                  {tutorialProject.downloadUrl && (
                    <a
                      href={tutorialProject.downloadUrl}
                      download={tutorialProject.downloadFileName || true}
                      onClick={() => onTrackDownload?.(tutorialProject.version)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        {tutorialProject.downloadLabel
                          ? tutorialProject.downloadLabel[lang]
                          : lang === 'zh'
                            ? '直接下载安装包'
                            : 'Download ZIP'}
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </BentoCard>
        </Reveal>
      )}

      {/* Apple Frosted Glass Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
          onClick={closeProject}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#161618] border border-black/10 dark:border-white/12 shadow-2xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeProject}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/[0.05] dark:bg-white/[0.08] flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-black/[0.1] dark:hover:bg-white/[0.15] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-3">
              <span
                className={[
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                  statusStyles[selectedProject.status],
                ].join(' ')}
              >
                {UI_TEXT.projects.status[selectedProject.status][lang]}
              </span>
              <span className="text-xs font-mono text-zinc-400">{selectedProject.version}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white pr-10">
              {selectedProject.title[lang]}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              {selectedProject.subtitle[lang]}
            </p>

            <p className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 mt-5">
              {selectedProject.summary[lang]}
            </p>

            <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07]">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                {UI_TEXT.projects.modalStory[lang]}
              </div>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {selectedProject.story[lang]}
              </p>
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                {UI_TEXT.projects.modalHighlights[lang]}
              </div>
              <ul className="space-y-2.5">
                {selectedProject.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <span className="w-5 h-5 rounded-full bg-[#0071E3]/12 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="leading-relaxed">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.videoUrl && (
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                  <span>
                    {selectedProject.videoTitle
                      ? selectedProject.videoTitle[lang]
                      : lang === 'zh'
                        ? '视频教程演示'
                        : 'Video Walkthrough'}
                  </span>
                  {selectedProject.videoDuration && (
                    <span className="font-mono text-zinc-400">{selectedProject.videoDuration}</span>
                  )}
                </div>
                <div className="rounded-2xl overflow-hidden bg-black border border-black/10 dark:border-white/10 aspect-video shadow-lg">
                  <video
                    src={selectedProject.videoUrl}
                    poster={selectedProject.videoPoster}
                    controls
                    playsInline
                    preload="none"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            {selectedProject.installSteps && selectedProject.installSteps.length > 0 && (
              <div
                className={[
                  'mt-6 p-4 rounded-2xl border',
                  selectedProject.status === 'reviewing'
                    ? 'bg-sky-500/[0.06] dark:bg-sky-500/[0.08] border-sky-500/20'
                    : 'bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] border-emerald-500/15',
                ].join(' ')}
              >
                <div
                  className={[
                    'text-xs font-semibold tracking-wider mb-2',
                    selectedProject.status === 'reviewing'
                      ? 'text-sky-700 dark:text-sky-300'
                      : 'text-emerald-700 dark:text-emerald-300',
                  ].join(' ')}
                >
                  {selectedProject.installTitle
                    ? selectedProject.installTitle[lang]
                    : lang === 'zh'
                      ? '免 GitHub 快速安装（3 步）'
                      : 'Quick Install (No GitHub Needed)'}
                </div>
                <ol className="space-y-1.5 text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 list-decimal list-inside">
                  {selectedProject.installSteps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step[lang]}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="mt-7 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-end gap-3">
              {selectedProject.copyActionText && onCopy && (
                <button
                  type="button"
                  onClick={() =>
                    onCopy(
                      selectedProject.copyActionText!,
                      selectedProject.copyActionFeedback
                        ? selectedProject.copyActionFeedback[lang]
                        : selectedProject.copyActionText!
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
                >
                  <Copy className="w-4 h-4" />
                  <span>
                    {selectedProject.copyActionLabel
                      ? selectedProject.copyActionLabel[lang]
                      : lang === 'zh'
                        ? '复制名称'
                        : 'Copy Name'}
                  </span>
                </button>
              )}

              {selectedProject.downloadUrl && (
                <a
                  href={selectedProject.downloadUrl}
                  download={selectedProject.downloadFileName || true}
                  onClick={() => onTrackDownload?.(selectedProject.version)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] hover:opacity-90 active:scale-[0.98] transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {selectedProject.downloadLabel
                      ? selectedProject.downloadLabel[lang]
                      : lang === 'zh'
                        ? '直接下载安装包 (.zip)'
                        : 'Download Package (.zip)'}
                  </span>
                </a>
              )}

              {selectedProject.linkUrl && selectedProject.linkLabel && (
                <a
                  href={selectedProject.linkUrl}
                  target={selectedProject.linkUrl.startsWith('#') ? undefined : '_blank'}
                  rel={selectedProject.linkUrl.startsWith('#') ? undefined : 'noreferrer'}
                  onClick={() => {
                    if (selectedProject.linkUrl?.startsWith('#')) {
                      closeProject();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium bg-[#0071E3] hover:bg-[#0077ED] text-white transition-colors"
                >
                  <span>{selectedProject.linkLabel[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
