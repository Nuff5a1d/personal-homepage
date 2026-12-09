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
      className="relative min-h-[90vh] flex items-end overflow-hidden bg-[#0B0B0A] text-[#EFECE6] border-b border-[#EFECE6]/10"
    >
      {/* Layer 1: Wide darkened ambient bleed so 16:9 darkroom edges feel seamless & cinematic */}
      <img
        src={PROFILE.heroVisualUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-30 brightness-50"
      />

      {/* Layer 2: Seamless Full-Height Darkroom Cinema Frame — zero card border, feathered edges, 100% of "大千世界" + cloud sea + silhouette visible */}
      <div className="pointer-events-none select-none absolute inset-0 flex justify-center lg:justify-end lg:pr-[6%] overflow-hidden">
        <div
          className="relative h-full w-full lg:w-auto lg:aspect-[3/4] max-w-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.92) 15%, #000 50%, rgba(0,0,0,0.92) 85%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.92) 15%, #000 50%, rgba(0,0,0,0.92) 85%, transparent 100%)',
          }}
        >
          <img
            src={PROFILE.heroVisualUrl}
            alt={lang === 'zh' ? '大千世界石牌坊与云海' : 'Daqian Shijie Stone Archway & Cloud Sea'}
            className="w-full h-full object-cover object-[center_20%] lg:object-contain lg:object-top brightness-[0.86] contrast-[1.06] cinema-slow-drift"
          />
        </div>
      </div>

      {/* Layer 3: Darkroom Cinema Vignette — keeps "大千世界" & cloud sea clear while grounding bottom typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,10,0.62) 0%, rgba(11,11,10,0.06) 24%, rgba(11,11,10,0.08) 54%, rgba(11,11,10,0.78) 80%, #0B0B0A 100%), linear-gradient(90deg, rgba(11,11,10,0.88) 0%, rgba(11,11,10,0.62) 34%, rgba(11,11,10,0.12) 64%, rgba(11,11,10,0.28) 100%)',
        }}
      />

      {/* Layer 4: Exact Plan 2 Cinema Stage Typography & Actions */}
      <div className="relative z-10 max-w-[1220px] w-full mx-auto px-5 sm:px-9 pt-[250px] sm:pt-44 lg:pt-36 pb-14 sm:pb-16 grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-10 lg:gap-12 items-end">
        <div>
          <h1 className="font-editorial text-[44px] sm:text-[58px] lg:text-[72px] font-bold leading-[1.12] tracking-[-0.02em] text-[#EFECE6] mb-6 drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
            {lang === 'zh' ? (
              <>
                理性造工具，
                <br />
                感性做
                <span
                  className={[
                    'text-[#E04F33]',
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
                    'text-[#E04F33]',
                    glitchOverdrive ? 'ember-pulse' : '',
                  ].join(' ')}
                >
                  romance
                </span>
                .
              </>
            )}
          </h1>

          <blockquote className="pl-5 border-l-2 border-[#E04F33] text-[15px] sm:text-[16px] leading-[1.9] text-[#EFECE6]/90 max-w-[610px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
            {PROFILE.aiManifesto.fullText[lang]}
          </blockquote>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-5 lg:text-right">
          <div className="flex items-center lg:flex-row-reverse gap-3">
            <button
              type="button"
              onClick={handleAvatarTap}
              aria-label="Kamisama avatar"
              className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#EFECE6]/30 shrink-0 focus:outline-none"
            >
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name[lang]}
                className="w-full h-full object-cover"
              />
            </button>
            <div className="font-code text-xs leading-[1.85] text-[#EFECE6]/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              <div className="text-[#EFECE6] font-medium">
                {PROFILE.name[lang]} · {PROFILE.handle}
              </div>
              <div>
                {PROFILE.location[lang]} · {PROFILE.role[lang]}
              </div>
              <div className="text-[#EFECE6]/70">
                {lang === 'zh'
                  ? '千川 v1.4.0 / 大千羊毛 v2.1.1 / 小满档期 v2.1.6'
                  : 'Qianchuan v1.4.0 / Daqian v2.1.1 / Xiaoman v2.1.6'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center lg:justify-end gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#E04F33] hover:bg-[#EA5E42] text-white text-sm font-medium transition-colors shadow-[0_10px_28px_rgba(224,79,51,0.35)]"
            >
              {lang === 'zh' ? '进入作品剧场' : 'Explore Works'}
            </a>
            <button
              type="button"
              onClick={onOpenDaqianQr}
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#0B0B0A]/55 backdrop-blur-sm border border-[#EFECE6]/30 text-[#EFECE6] hover:border-[#EFECE6] hover:bg-[#EFECE6]/10 text-sm font-medium transition-colors"
            >
              {lang === 'zh' ? '扫码大千羊毛' : 'Scan Daqian Mini Program'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
