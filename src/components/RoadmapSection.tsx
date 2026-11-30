import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Compass,
  Flame,
  MessageSquarePlus,
  Sparkles,
} from 'lucide-react';
import { Lang, PROFILE, RoadmapItem, RoadmapStatus } from '../data/profile';
import { BentoCard } from './BentoCard';
import { Reveal } from './Reveal';

interface RoadmapSectionProps {
  lang: Lang;
}

type FilterKey = 'all' | RoadmapStatus;

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const items = PROFILE.roadmap;
  const filtered =
    filter === 'all' ? items : items.filter((item) => item.status === filter);

  const counts = {
    all: items.length,
    in_progress: items.filter((i) => i.status === 'in_progress').length,
    planned: items.filter((i) => i.status === 'planned').length,
    shipped: items.filter((i) => i.status === 'shipped').length,
  };

  const filterLabels: Record<FilterKey, { zh: string; en: string }> = {
    all: { zh: `全部 (${counts.all})`, en: `All (${counts.all})` },
    in_progress: { zh: `开发中 (${counts.in_progress})`, en: `Building (${counts.in_progress})` },
    planned: { zh: `规划中 (${counts.planned})`, en: `Planned (${counts.planned})` },
    shipped: { zh: `已上线 (${counts.shipped})`, en: `Shipped (${counts.shipped})` },
  };

  const statusMeta: Record<
    RoadmapStatus,
    { label: { zh: string; en: string }; cls: string; icon: React.ReactNode }
  > = {
    in_progress: {
      label: { zh: '开发中', en: 'In Progress' },
      cls: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
      icon: <Flame className="w-3 h-3" />,
    },
    planned: {
      label: { zh: '规划中', en: 'Planned' },
      cls: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
      icon: <Clock3 className="w-3 h-3" />,
    },
    shipped: {
      label: { zh: '已上线', en: 'Shipped' },
      cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
      icon: <CheckCircle2 className="w-3 h-3" />,
    },
  };

  const priorityCls: Record<RoadmapItem['priority'], string> = {
    P0: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/20',
    P1: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20',
    P2: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 border-zinc-500/20',
  };

  return (
    <section id="roadmap" className="scroll-mt-24 pt-14 sm:pt-18">
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#0071E3] dark:text-[#2997FF] mb-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? 'PUBLIC ROADMAP · 需求共建与路线图' : 'PUBLIC ROADMAP · COMMUNITY DRIVEN'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] dark:text-white">
              {lang === 'zh' ? '听大家的反馈，逐条打磨落地。' : 'Built with user feedback, shipped step by step.'}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5 max-w-2xl">
              {lang === 'zh'
                ? '粉丝群和评论区里大家提的真实痛点，都会整理进这张公开路线图里，按优先级逐条实现。'
                : 'Real operator suggestions from the community are tracked openly here and implemented one by one.'}
            </p>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] self-start overflow-x-auto no-scrollbar max-w-full">
            {(['all', 'in_progress', 'planned', 'shipped'] as FilterKey[]).map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={[
                    'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap',
                    active
                      ? 'bg-white dark:bg-white text-[#1D1D1F] shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white',
                  ].join(' ')}
                >
                  {filterLabels[key][lang]}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
        {filtered.map((item, idx) => {
          const st = statusMeta[item.status];
          return (
            <Reveal key={item.id} delayMs={idx * 55} className="h-full">
              <BentoCard className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={[
                          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border',
                          st.cls,
                        ].join(' ')}
                      >
                        {st.icon}
                        {st.label[lang]}
                      </span>
                      <span
                        className={[
                          'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border',
                          priorityCls[item.priority],
                        ].join(' ')}
                      >
                        {item.priority}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-white leading-snug">
                    {item.title[lang]}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mt-2.5">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between gap-2 text-[11px]">
                  <span
                    className={[
                      'inline-flex items-center gap-1 font-medium',
                      item.fromCommunity
                        ? 'text-[#0071E3] dark:text-[#2997FF]'
                        : 'text-zinc-500 dark:text-zinc-400',
                    ].join(' ')}
                  >
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>{item.source[lang]}</span>
                  </span>
                  <span className="font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                    {item.target[lang]}
                  </span>
                </div>
              </BentoCard>
            </Reveal>
          );
        })}

        {/* Community Wish Card CTA */}
        <Reveal delayMs={filtered.length * 55} className="h-full">
          <a href="#contact" className="block h-full group">
            <BentoCard
              interactive
              className="p-6 h-full flex flex-col justify-between border-dashed border-black/15 dark:border-white/15 bg-gradient-to-br from-[#0071E3]/[0.04] via-transparent to-purple-500/[0.05] dark:from-[#2997FF]/[0.07] dark:to-purple-500/[0.08]"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF] flex items-center justify-center mb-4">
                  <MessageSquarePlus className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-white group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
                  {lang === 'zh' ? '你还有什么想加的新功能？' : 'Have a feature idea or pain point?'}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 mt-2">
                  {lang === 'zh'
                    ? '无论是多店铺管理、直播大屏分析还是千川日常小痛点，欢迎留言或进粉丝群告诉我——合理的高频需求都会排期做出来。'
                    : 'Whether it is multi-shop ops, live-room analysis, or daily Qianchuan pain points, drop a note below — high-value ideas get prioritized and built.'}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between text-xs font-medium text-[#0071E3] dark:text-[#2997FF]">
                <span>{lang === 'zh' ? '去留言板 / 加我提需求' : 'Submit a Suggestion'}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </BentoCard>
          </a>
        </Reveal>
      </div>
    </section>
  );
};
