import React, { useCallback, useEffect, useState } from 'react';
import { Command, Copy, X } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { NotesSection } from './components/NotesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { StatsModal } from './components/StatsModal';
import { Toast } from './components/Toast';
import { Lang, PROFILE } from './data/profile';
import { useModalEffect } from './hooks/useModalEffect';

type QrModalKind = 'wechat' | 'official' | 'daqian' | null;

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('homepage_lang');
    return saved === 'en' ? 'en' : 'zh';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('kamisama_theme_v2');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [qrModal, setQrModal] = useState<QrModalKind>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [prefillSignal, setPrefillSignal] = useState<{
    topicIndex: number;
    text: string;
    nonce: number;
  } | null>(null);

  const [urlAdminKey] = useState<string>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const val = params.get('stats');
      return val && val !== '1' ? val : '';
    } catch {
      return '';
    }
  });
  const [statsOpen, setStatsOpen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.has('stats');
    } catch {
      return false;
    }
  });
  const [glitchOverdrive, setGlitchOverdrive] = useState(false);

  const closeQrModal = useCallback(() => setQrModal(null), []);
  useModalEffect(Boolean(qrModal), closeQrModal);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('kamisama_theme_v2', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('homepage_lang', lang);
    document.title = PROFILE.name[lang];
  }, [lang]);

  // Global Cmd/Ctrl+K for Command Palette & Ctrl/Cmd+Shift+S for hidden owner stats
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 's') {
        e.preventDefault();
        setStatsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 2400);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const handleCopy = useCallback(
    async (text: string, feedback: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(feedback);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(feedback);
      }
    },
    [showToast]
  );

  // Silent owner-only homepage visit telemetry (completely invisible to visitors)
  useEffect(() => {
    if (window.location.search.includes('stats')) return;
    const todayKey = new Date().toISOString().slice(0, 10);
    const sessionKey = 'kamisama_visit_tracked_session';
    const uvKey = 'kamisama_uv_last_day';
    if (sessionStorage.getItem(sessionKey) === '1') return;

    const isNewVisitor = localStorage.getItem(uvKey) !== todayKey;
    sessionStorage.setItem(sessionKey, '1');
    if (isNewVisitor) localStorage.setItem(uvKey, todayKey);

    fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'visit', isNewVisitor }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  const handleTrackDownload = useCallback((version: string) => {
    const payload = JSON.stringify({ event: 'download', version });
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        if (navigator.sendBeacon('/api/stats', blob)) return;
      }
    } catch {
      // fallback
    }
    fetch('/api/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, []);

  const handleToggleOverdrive = useCallback(() => {
    setGlitchOverdrive((prev) => {
      const next = !prev;
      showToast(
        next
          ? lang === 'zh'
            ? '已开启「故障浪漫 · 信号超频」彩蛋模式'
            : 'Glitch Romance Overdrive enabled'
          : lang === 'zh'
            ? '已切回暗房默认模式'
            : 'Returned to Darkroom mode'
      );
      return next;
    });
  }, [lang, showToast]);

  const handleReserveXiaoman = useCallback(() => {
    setPrefillSignal({
      topicIndex: 2,
      text:
        lang === 'zh'
          ? '想预约「小满档期」小程序正式上线第一时间通知！'
          : 'Please notify me when Xiaoman Schedule launches on WeChat!',
      nonce: Date.now(),
    });
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [lang]);

  const qrContent =
    qrModal === 'daqian'
      ? {
          title: lang === 'zh' ? '大千羊毛 · 官方微信小程序码' : 'Daqian Yangmao · WeChat QR',
          img: PROFILE.contact.daqianQrUrl,
          desc:
            lang === 'zh'
              ? '微信扫码或长按识别，免登录零广告，23 个官方领券入口 + 附近有券。'
              : 'Scan in WeChat — zero login, zero ads, 23 official portals + LBS deals.',
          copyValue: '',
        }
      : qrModal === 'official'
        ? {
            title:
              lang === 'zh'
                ? `微信公众号 · ${PROFILE.contact.officialAccountName}`
                : `WeChat Official · ${PROFILE.contact.officialAccountName}`,
            img: PROFILE.contact.officialAccountQrUrl,
            desc:
              lang === 'zh'
                ? '关注获取千川插件新版更新、小程序上线动态与实战复盘。'
                : 'Follow for release updates and behind-the-scenes build logs.',
            copyValue: PROFILE.contact.officialAccountName,
          }
        : qrModal === 'wechat'
          ? {
              title:
                lang === 'zh'
                  ? `个人微信 · ${PROFILE.contact.wechatId}`
                  : `WeChat · ${PROFILE.contact.wechatId}`,
              img: PROFILE.contact.wechatQrUrl,
              desc:
                lang === 'zh'
                  ? '扫码添加微信，请备注来意（千川插件 / 小程序 / 合作交流）。'
                  : 'Scan to connect on WeChat — feel free to mention which project brought you here.',
              copyValue: PROFILE.contact.wechatId,
            }
          : null;

  return (
    <div
      className={[
        'min-h-screen darkroom-canvas darkroom-ambient transition-colors duration-300',
        glitchOverdrive ? 'glitch-overdrive' : '',
      ].join(' ')}
    >
      <Toast message={toastMsg} />

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenPalette={() => setPaletteOpen(true)}
        onSecretTrigger={() => setStatsOpen(true)}
        glitchOverdrive={glitchOverdrive}
      />

      <main>
        <HeroBento
          lang={lang}
          onOpenDaqianQr={() => setQrModal('daqian')}
          onSecretTrigger={() => setStatsOpen(true)}
          glitchOverdrive={glitchOverdrive}
        />
        <ProjectsSection
          lang={lang}
          onTrackDownload={handleTrackDownload}
          onOpenDaqianQr={() => setQrModal('daqian')}
          onReserveXiaoman={handleReserveXiaoman}
        />
        <RoadmapSection lang={lang} />
        <NotesSection lang={lang} onCopy={handleCopy} />
        <ContactSection
          lang={lang}
          onCopy={handleCopy}
          onOpenQr={() => setQrModal('wechat')}
          onOpenOfficialQr={() => setQrModal('official')}
          onNotify={showToast}
          prefillSignal={prefillSignal}
        />
      </main>

      <footer className="border-t border-[#171614]/10 dark:border-[#EFECE6]/10 py-9">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-9 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#78736A] dark:text-[#6D6861]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name[lang]} · kamisama.si
          </div>
          <div className="flex items-center gap-3">
            <span>{PROFILE.philosophy[lang]}</span>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-code border border-[#171614]/15 dark:border-[#EFECE6]/15 hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40 transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        theme={theme}
        glitchOverdrive={glitchOverdrive}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleOverdrive={handleToggleOverdrive}
        onOpenQr={() => setQrModal('wechat')}
        onOpenDaqianQr={() => setQrModal('daqian')}
        onTrackDownload={handleTrackDownload}
        onCopy={handleCopy}
      />

      {/* Owner-only Private Analytics Modal (invisible to regular visitors) */}
      <StatsModal
        isOpen={statsOpen}
        onClose={() => setStatsOpen(false)}
        lang={lang}
        initialKey={urlAdminKey}
      />

      {/* QR Lightbox Modal (Daqian Mini Program / Personal WeChat / Official Account) */}
      {qrContent && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={closeQrModal}
        >
          <div
            className="w-full max-w-[420px] rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/20 p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <h3 className="text-base font-bold text-[#171614] dark:text-[#EFECE6]">
                {qrContent.title}
              </h3>
              <button
                type="button"
                onClick={closeQrModal}
                aria-label="Close modal"
                className="p-1.5 rounded-full border border-[#171614]/15 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:text-[#171614] dark:hover:text-[#EFECE6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center">
              <img
                src={qrContent.img}
                alt={qrContent.title}
                className="w-[252px] h-[252px] object-contain mx-auto mb-4 bg-white p-3 rounded-xl border border-black/10"
              />
              <p className="text-sm text-[#534F49] dark:text-[#A6A198] leading-relaxed">
                {qrContent.desc}
              </p>

              {qrContent.copyValue && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      qrContent.copyValue,
                      lang === 'zh'
                        ? `已复制：${qrContent.copyValue}`
                        : `Copied: ${qrContent.copyValue}`
                    )
                  }
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#171614]/20 dark:border-[#EFECE6]/20 text-xs font-medium text-[#171614] dark:text-[#EFECE6] hover:border-[#171614] dark:hover:border-[#EFECE6] transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '复制名称 / 账号' : 'Copy ID'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
