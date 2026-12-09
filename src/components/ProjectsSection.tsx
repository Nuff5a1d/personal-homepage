import React, { useCallback, useState } from 'react';
import { Download, ExternalLink, Play, QrCode, X } from 'lucide-react';
import { Lang, PROFILE, UI_TEXT } from '../data/profile';
import { useModalEffect } from '../hooks/useModalEffect';

interface ProjectsSectionProps {
  lang: Lang;
  onTrackDownload: (version: string) => void;
  onOpenDaqianQr: () => void;
  onReserveXiaoman: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  onTrackDownload,
  onOpenDaqianQr,
  onReserveXiaoman,
}) => {
  const [videoOpen, setVideoOpen] = useState(false);

  const closeVideo = useCallback(() => setVideoOpen(false), []);
  useModalEffect(videoOpen, closeVideo);

  const qianchuan = PROFILE.projects.find((p) => p.id === 'qianchuan-roi-monitor')!;
  const daqian = PROFILE.projects.find((p) => p.id === 'daqian-yangmao')!;
  const xiaoman = PROFILE.projects.find((p) => p.id === 'xiaoman-dangqi')!;

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-20 sm:py-24 border-b border-[#171614]/10 dark:border-[#EFECE6]/10"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-9">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold leading-[1.2] text-[#171614] dark:text-[#EFECE6]">
            {UI_TEXT.projects.heading[lang]}
          </h2>
          <p className="text-[15px] text-[#534F49] dark:text-[#A6A198] max-w-[440px] lg:text-right">
            {UI_TEXT.projects.subheading[lang]}
          </p>
        </div>

        {/* Theater Feature 1: 全链路千川监控 v1.4.0 */}
        <article className="rounded-2xl overflow-hidden bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/15 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] border-b border-[#171614]/10 dark:border-[#EFECE6]/10">
            {/* Dark cinema screen frame for real Qianchuan UI */}
            <div className="p-6 sm:p-9 bg-[#121316] dark:bg-[#0F1013] lg:border-r border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-center">
              <img
                src={qianchuan.previewImageUrl}
                alt={qianchuan.title[lang]}
                className="rounded-xl border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.62)] max-h-[420px] w-auto object-contain"
              />
            </div>

            {/* Specification & actions */}
            <div className="p-7 sm:p-10 flex flex-col justify-between gap-7">
              <div>
                <div className="font-code text-xs text-[#2C6B50] dark:text-[#67B892] tracking-[0.03em] mb-3">
                  {UI_TEXT.projects.status.live[lang]} · Chrome {qianchuan.version}
                </div>
                <h3 className="font-editorial text-[26px] sm:text-[30px] font-bold leading-snug text-[#171614] dark:text-[#EFECE6] mb-3">
                  {qianchuan.title[lang]}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#534F49] dark:text-[#A6A198]">
                  {qianchuan.summary[lang]}
                </p>

                <ul className="mt-6 pt-5 border-t border-[#171614]/10 dark:border-[#EFECE6]/10 space-y-2.5 text-sm text-[#35322E] dark:text-[#EFECE6]/85">
                  {qianchuan.highlights.map((hl, idx) => (
                    <li key={idx} className="pl-4 relative leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] w-1.5 h-1.5 rounded-full bg-[#C83E2B] dark:bg-[#E04F33]"
                      />
                      {hl[lang]}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {qianchuan.downloadUrl && (
                  <a
                    href={qianchuan.downloadUrl}
                    download={qianchuan.downloadFileName}
                    onClick={() => onTrackDownload(qianchuan.version)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C83E2B] dark:bg-[#E04F33] hover:bg-[#B03221] dark:hover:bg-[#EA5E42] text-white text-sm font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>{qianchuan.downloadLabel?.[lang]}</span>
                  </a>
                )}
                {qianchuan.secondaryUrl && (
                  <a
                    href={qianchuan.secondaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#171614]/25 dark:border-[#EFECE6]/25 text-[#171614] dark:text-[#EFECE6] hover:border-[#171614] dark:hover:border-[#EFECE6] text-sm font-medium transition-colors"
                  >
                    <span>{qianchuan.secondaryLabel?.[lang]}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Bottom walkthrough bar */}
          <div className="px-6 sm:px-9 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#EFECE4]/70 dark:bg-white/[0.02]">
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="flex items-center gap-4 text-left group"
            >
              <div className="relative w-[88px] h-[50px] rounded-md overflow-hidden border border-[#171614]/15 dark:border-[#EFECE6]/20 shrink-0">
                <img
                  src={qianchuan.videoPoster}
                  alt={qianchuan.videoTitle?.[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-0 bg-black/35 flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white" />
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#171614] dark:text-[#EFECE6] group-hover:text-[#E04F33] transition-colors">
                  {qianchuan.videoTitle?.[lang]}
                </div>
                <div className="text-xs text-[#78736A] dark:text-[#A6A198] mt-0.5">
                  {lang === 'zh'
                    ? '解压加载到开启监控、配置企微推送的完整实操演示（01:45）'
                    : 'Unzip, load in Chrome, and configure webhook alerts in 01:45'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="px-4 py-2 rounded-md border border-[#171614]/25 dark:border-[#EFECE6]/25 text-xs sm:text-sm font-medium text-[#171614] dark:text-[#EFECE6] hover:border-[#171614] dark:hover:border-[#EFECE6] transition-colors shrink-0"
            >
              {lang === 'zh' ? '立即播放教程' : 'Watch Walkthrough'}
            </button>
          </div>
        </article>

        {/* Theater Row 2: Two WeChat Mini Programs side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 大千羊毛 v2.1.1 — LIVE with Official QR */}
          <article className="rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/15 p-7 sm:p-9 flex flex-col justify-between gap-7">
            <div>
              <div className="rounded-xl bg-[#ECE8DF] dark:bg-[#0F0F0E] border border-[#171614]/10 dark:border-[#EFECE6]/10 p-7 min-h-[296px] flex items-center justify-center">
                <button
                  type="button"
                  onClick={onOpenDaqianQr}
                  title={lang === 'zh' ? '点击放大官方小程序码' : 'Click to enlarge QR code'}
                  className="bg-white px-5 pt-4 pb-3.5 rounded-2xl shadow-[0_18px_46px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:scale-[1.03] transition-transform cursor-zoom-in text-center"
                >
                  <img
                    src={daqian.qrUrl}
                    alt={daqian.title[lang]}
                    className="w-[186px] h-[186px] object-contain mx-auto mb-2.5"
                  />
                  <span className="block text-[13px] font-semibold text-[#171614]">
                    {lang === 'zh' ? '微信扫码 · 大千羊毛' : 'Scan in WeChat · Daqian'}
                  </span>
                </button>
              </div>

              <div className="mt-7">
                <div className="font-code text-xs text-[#2C6B50] dark:text-[#67B892] mb-2.5">
                  {lang === 'zh' ? '已正式上线 · 微信小程序' : 'Live · WeChat Mini Program'} {daqian.version}
                </div>
                <h3 className="font-editorial text-[26px] font-bold text-[#171614] dark:text-[#EFECE6] mb-3">
                  {daqian.title[lang]}
                </h3>
                <p className="text-sm leading-[1.8] text-[#534F49] dark:text-[#A6A198]">
                  {daqian.summary[lang]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDaqianQr}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C83E2B] dark:bg-[#E04F33] hover:bg-[#B03221] dark:hover:bg-[#EA5E42] text-white text-sm font-medium transition-colors"
              >
                <QrCode className="w-4 h-4" />
                <span>{lang === 'zh' ? '放大官方小程序码' : 'Enlarge Official QR'}</span>
              </button>
            </div>
          </article>

          {/* 小满档期 v2.1.6 — Launching Soon */}
          <article className="rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/15 p-7 sm:p-9 flex flex-col justify-between gap-7">
            <div>
              <div
                className="rounded-xl p-7 min-h-[296px] flex items-center justify-center border border-[#B84A62]/20 dark:border-[#E8A1B1]/25"
                style={{
                  background:
                    'radial-gradient(circle at 32% 30%, rgba(184, 74, 98, 0.25) 0%, #1B1517 65%, #121011 100%)',
                }}
              >
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <img
                    src={xiaoman.previewImageUrl}
                    alt={xiaoman.title[lang]}
                    className="w-[152px] rounded-[18px] shadow-[0_22px_48px_rgba(0,0,0,0.55)] border border-white/15"
                  />
                  <div className="max-w-[180px] text-center sm:text-left">
                    <img
                      src={xiaoman.logoUrl}
                      alt={xiaoman.title[lang]}
                      className="w-13 h-13 w-[52px] h-[52px] rounded-xl mb-3 mx-auto sm:mx-0 shadow-[0_8px_24px_rgba(184,74,98,0.34)]"
                    />
                    <strong className="block text-[17px] text-white mb-1.5">
                      {xiaoman.title[lang]}
                    </strong>
                    <span className="block text-[13px] text-[#F4ECEE]/75 leading-relaxed">
                      {lang === 'zh'
                        ? '晨雾画报美学，告别蓝领招工感，永久 100% 免费'
                        : 'Morning Mist editorial design, 100% free forever'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <div className="font-code text-xs text-[#B84A62] dark:text-[#E8A1B1] mb-2.5">
                  {lang === 'zh' ? '即将上线 · 微信小程序' : 'Launching Soon · WeChat Mini Program'} {xiaoman.version}
                </div>
                <h3 className="font-editorial text-[26px] font-bold text-[#171614] dark:text-[#EFECE6] mb-3">
                  {xiaoman.title[lang]}
                </h3>
                <p className="text-sm leading-[1.8] text-[#534F49] dark:text-[#A6A198]">
                  {xiaoman.summary[lang]}
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onReserveXiaoman}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#171614]/25 dark:border-[#EFECE6]/25 text-[#171614] dark:text-[#EFECE6] hover:border-[#171614] dark:hover:border-[#EFECE6] text-sm font-medium transition-colors"
              >
                {lang === 'zh' ? '预约上线通知' : 'Notify Me on Launch'}
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* 1080p Tutorial Video Modal */}
      {videoOpen && qianchuan.videoUrl && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={closeVideo}
        >
          <div
            className="w-full max-w-[860px] rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/20 p-5 sm:p-7 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-[#171614] dark:text-[#EFECE6]">
                  {qianchuan.videoTitle?.[lang]}
                </h3>
                <p className="text-xs text-[#78736A] dark:text-[#A6A198] mt-0.5">
                  {lang === 'zh'
                    ? '安装步骤完全适用于最新 v1.4.0 安装包'
                    : 'Steps apply identically to the latest v1.4.0 package'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close video"
                className="p-2 rounded-full border border-[#171614]/15 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:text-[#171614] dark:hover:text-[#EFECE6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <video
              controls
              autoPlay
              playsInline
              poster={qianchuan.videoPoster}
              className="w-full rounded-xl bg-black border border-white/10"
            >
              <source src={qianchuan.videoUrl} type="video/mp4" />
            </video>

            {qianchuan.installSteps && (
              <ol className="mt-5 pt-4 border-t border-[#171614]/10 dark:border-[#EFECE6]/10 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#534F49] dark:text-[#A6A198]">
                {qianchuan.installSteps.map((step, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-lg bg-[#EFECE4]/70 dark:bg-white/[0.03] border border-[#171614]/10 dark:border-[#EFECE6]/10 leading-relaxed"
                  >
                    <span className="font-code text-[#C83E2B] dark:text-[#E04F33] mr-1.5">
                      {i + 1}.
                    </span>
                    {step[lang]}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
