import React, { useRef } from 'react';
import { Lang, PROFILE } from '../data/profile';

interface HeroBentoProps {
  lang: Lang;
  onOpenDaqianQr: () => void;
  onSecretTrigger?: () => void;
  glitchOverdrive: boolean;
}

export const HeroBento: React.FC<HeroBentoProps> = ({
  lang,
  onOpenDaqianQr,
  onSecretTrigger,
  glitchOverdrive,
}) => {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handleAvatarTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      tapTimerRef.current = null;
      onSecretTrigger?.();
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
      tapTimerRef.current = null;
    }, 1800);
  };

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#171614]/10 dark:border-[#EFECE6]/10 pt-[88px] pb-14 lg:pt-[104px] lg:pb-20"
    >
      {/* Subtle darkroom atmospheric glow behind stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 72% 42%, rgba(92, 118, 160, 0.14), transparent 68%), radial-gradient(ellipse 40% 36% at 18% 72%, rgba(224, 79, 51, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-9">
        <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-10 lg:gap-14 items-center">
          {/* Left column: Darkroom Editorial Copy & AI Manifesto */}
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-7">
              <button
                type="button"
                onClick={handleAvatarTap}
                aria-label="Kamisama avatar"
                className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#171614]/15 dark:ring-[#EFECE6]/25 shrink-0 focus:outline-none"
              >
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name[lang]}
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="font-code text-xs leading-relaxed text-[#78736A] dark:text-[#A6A198]">
                <div className="text-[#171614] dark:text-[#EFECE6] font-medium">
                  {PROFILE.name[lang]} · {PROFILE.handle}
                </div>
                <div>
                  {PROFILE.location[lang]} · {PROFILE.role[lang]}
                </div>
              </div>
            </div>

            <h1 className="font-editorial text-[42px] sm:text-[56px] lg:text-[66px] font-bold leading-[1.12] tracking-[-0.02em] text-[#171614] dark:text-[#EFECE6] mb-7">
              {lang === 'zh' ? (
                <>
                  理性造工具，
                  <br />
                  感性做
                  <span
                    className={[
                      'text-[#C83E2B] dark:text-[#E04F33]',
                      glitchOverdrive ? 'ember-pulse' : '',
                    ].join(' ')}
                  >
                    浪漫
                  </span>
                  。
                </>
              ) : (
                <>
                  Sharp tools,
                  <br />
                  raw{' '}
                  <span
                    className={[
                      'text-[#C83E2B] dark:text-[#E04F33]',
                      glitchOverdrive ? 'ember-pulse' : '',
                    ].join(' ')}
                  >
                    romance
                  </span>
                  .
                </>
              )}
            </h1>

            <blockquote className="pl-5 border-l-2 border-[#C83E2B] dark:border-[#E04F33] text-[15px] sm:text-[16px] leading-[1.9] text-[#433F3A] dark:text-[#EFECE6]/85 max-w-[580px] mb-9">
              {PROFILE.aiManifesto.fullText[lang]}
            </blockquote>

            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#C83E2B] dark:bg-[#E04F33] hover:bg-[#B03221] dark:hover:bg-[#EA5E42] text-white text-sm font-medium transition-colors"
              >
                {lang === 'zh' ? '进入作品剧场' : 'Explore Works'}
              </a>
              <button
                type="button"
                onClick={onOpenDaqianQr}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-[#171614]/25 dark:border-[#EFECE6]/25 text-[#171614] dark:text-[#EFECE6] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-sm font-medium transition-colors"
              >
                {lang === 'zh' ? '扫码大千羊毛' : 'Scan Daqian Mini Program'}
              </button>
            </div>

            {/* Compact live product index */}
            <div className="pt-6 border-t border-[#171614]/10 dark:border-[#EFECE6]/10 grid grid-cols-3 gap-4 max-w-[560px]">
              <div>
                <div className="font-code text-[11px] text-[#78736A] dark:text-[#6D6861] mb-1">
                  {lang === 'zh' ? 'Chrome 插件' : 'Extension'}
                </div>
                <div className="text-[13px] sm:text-sm font-medium text-[#171614] dark:text-[#EFECE6]">
                  {lang === 'zh' ? '全链路千川 v1.4.0' : 'Qianchuan v1.4.0'}
                </div>
              </div>
              <div>
                <div className="font-code text-[11px] text-[#2C6B50] dark:text-[#67B892] mb-1">
                  {lang === 'zh' ? '已正式上线' : 'Live on WeChat'}
                </div>
                <div className="text-[13px] sm:text-sm font-medium text-[#171614] dark:text-[#EFECE6]">
                  {lang === 'zh' ? '大千羊毛 v2.1.1' : 'Daqian v2.1.1'}
                </div>
              </div>
              <div>
                <div className="font-code text-[11px] text-[#B84A62] dark:text-[#E8A1B1] mb-1">
                  {lang === 'zh' ? '即将上线' : 'Launching Soon'}
                </div>
                <div className="text-[13px] sm:text-sm font-medium text-[#171614] dark:text-[#EFECE6]">
                  {lang === 'zh' ? '小满档期 v2.1.6' : 'Xiaoman v2.1.6'}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Full 3:4 Darkroom Matted Portrait Frame — "大千世界" + Cloud Sea + Silhouette 100% Visible! */}
          <figure className="order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-[460px] lg:max-w-[500px] aspect-[3/4] rounded-2xl overflow-hidden bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/15 shadow-[0_28px_70px_rgba(0,0,0,0.18)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.72)]">
              <img
                src={PROFILE.heroVisualUrl}
                alt={lang === 'zh' ? '大千世界石牌坊与云海' : 'Daqian Shijie Stone Archway & Cloud Sea'}
                className="w-full h-full object-cover object-center cinema-slow-drift"
              />
              {/* Subtle darkroom top/bottom film vignette that keeps "大千世界" plaque crystal clear */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,11,10,0.12) 0%, rgba(11,11,10,0) 24%, rgba(11,11,10,0) 76%, rgba(11,11,10,0.58) 100%)',
                }}
              />
              <figcaption className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-[#EFECE6]/90 font-code">
                <span>{lang === 'zh' ? '大千世界 · 云海之上' : 'Above the Cloud Sea'}</span>
                <span className="opacity-75">34.26°N · 108.94°E</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};
