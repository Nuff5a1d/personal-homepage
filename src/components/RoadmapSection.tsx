import React, { useState } from 'react';
import { Lang, PROFILE, RoadmapStatus, UI_TEXT } from '../data/profile';

interface RoadmapSectionProps {
  lang: Lang;
}

type FilterKey = 'all' | RoadmapStatus;

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const items = PROFILE.roadmap;
  const filtered =
    filter === 'all' ? items : items.filter((item) => item.status === filter);

  const filterLabels: Record<FilterKey, { zh: string; en: string }> = {
    all: { zh: '全部', en: 'All' },
    in_progress: { zh: '开发中', en: 'In Progress' },
    planned: { zh: '规划中', en: 'Planned' },
    shipped: { zh: '已上线', en: 'Shipped' },
  };

  const statusMeta: Record<
    RoadmapStatus,
    { label: { zh: string; en: string }; cls: string }
  > = {
    in_progress: {
      label: { zh: '开发中', en: 'Building' },
      cls: 'text-[#C83E2B] dark:text-[#E04F33]',
    },
    planned: {
      label: { zh: '规划中', en: 'Planned' },
      cls: 'text-[#78736A] dark:text-[#A6A198]',
    },
    shipped: {
      label: { zh: '已上线', en: 'Shipped' },
      cls: 'text-[#2C6B50] dark:text-[#67B892]',
    },
  };

  return (
    <section
      id="roadmap"
      className="scroll-mt-20 py-20 sm:py-24 border-b border-[#171614]/10 dark:border-[#EFECE6]/10"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold leading-[1.2] text-[#171614] dark:text-[#EFECE6]">
              {UI_TEXT.roadmap.heading[lang]}
            </h2>
            <p className="text-[15px] text-[#534F49] dark:text-[#A6A198] mt-2.5 max-w-[540px]">
              {UI_TEXT.roadmap.subheading[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'in_progress', 'planned', 'shipped'] as FilterKey[]).map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={[
                    'px-4 py-1.5 rounded-full text-[13px] border transition-colors',
                    active
                      ? 'bg-[#171614] dark:bg-[#EFECE6] text-[#F4F1EA] dark:text-[#0B0B0A] border-[#171614] dark:border-[#EFECE6] font-medium'
                      : 'border-[#171614]/15 dark:border-[#EFECE6]/15 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40',
                  ].join(' ')}
                >
                  {filterLabels[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Screening-list hairline table */}
        <div className="border-t border-[#171614]/15 dark:border-[#EFECE6]/15">
          {filtered.map((item) => {
            const st = statusMeta[item.status];
            return (
              <div
                key={item.id}
                className="py-6 px-2 sm:px-3 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 grid grid-cols-1 md:grid-cols-[92px_92px_1fr_150px] gap-2 md:gap-5 items-baseline hover:bg-black/[0.02] dark:hover:bg-[#141412] transition-colors"
              >
                <span className="font-code text-xs text-[#78736A] dark:text-[#6D6861]">
                  {item.date}
                </span>
                <span className={['font-code text-xs font-medium', st.cls].join(' ')}>
                  {st.label[lang]}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#171614] dark:text-[#EFECE6] leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-[#534F49] dark:text-[#A6A198] mt-1 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>
                <span className="font-code text-xs text-[#78736A] dark:text-[#6D6861] md:text-right">
                  {item.target[lang]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
