import React, { useEffect, useRef, useState } from 'react';
import { Command, Languages, Moon, Sun, Zap } from 'lucide-react';
import { Lang, PROFILE, UI_TEXT } from '../data/profile';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onSecretTrigger?: () => void;
  glitchOverdrive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenPalette,
  onSecretTrigger,
  glitchOverdrive,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#overview');
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  // 5 rapid taps on avatar/brand opens hidden owner-only private stats dashboard
  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 5) {
      e.preventDefault();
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

  const navItems = [
    { href: '#projects', label: UI_TEXT.nav.projects[lang] },
    { href: '#roadmap', label: UI_TEXT.nav.roadmap[lang] },
    { href: '#notes', label: UI_TEXT.nav.notes[lang] },
    { href: '#contact', label: UI_TEXT.nav.contact[lang] },
  ];

  useEffect(() => {
    let rafId = 0;
    const sectionIds = ['overview', 'projects', 'roadmap', 'notes', 'contact'];

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 36);
        const pivot = window.scrollY + 200;
        let current = '#overview';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= pivot) {
            current = `#${id}`;
          }
        }
        setActiveSection(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#F4F1EA]/90 dark:bg-[#0B0B0A]/90 backdrop-blur-md border-b border-[#171614]/10 dark:border-[#EFECE6]/10'
          : 'bg-gradient-to-b from-[#F4F1EA]/90 dark:from-[#0B0B0A]/85 to-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-9 h-[68px] flex items-center justify-between gap-4">
        {/* Brand mark (5 rapid taps triggers hidden private stats) */}
        <a
          href="#overview"
          onClick={handleBrandClick}
          className="flex items-center gap-3 shrink-0 select-none group"
        >
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name[lang]}
            className="w-8 h-8 rounded-full object-cover ring-1 ring-[#171614]/15 dark:ring-[#EFECE6]/25 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex items-baseline gap-2.5">
            <span className="text-[15px] font-bold tracking-[0.04em] uppercase text-[#171614] dark:text-[#EFECE6]">
              {PROFILE.name[lang]}
            </span>
            <span className="hidden sm:inline font-code text-xs text-[#78736A] dark:text-[#A6A198]">
              kamisama.si
            </span>
          </div>
          {glitchOverdrive && (
            <span className="hidden lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-code font-semibold bg-[#E04F33]/15 text-[#E04F33] border border-[#E04F33]/30">
              <Zap className="w-2.5 h-2.5" />
              OVERDRIVE
            </span>
          )}
        </a>

        {/* Clean darkroom navigation (no Code MV) */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navItems.map((item) => {
            const active = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={[
                  'transition-colors py-1',
                  active
                    ? 'text-[#171614] dark:text-[#EFECE6] font-medium'
                    : 'text-[#534F49] dark:text-[#A6A198] hover:text-[#171614] dark:hover:text-[#EFECE6]',
                ].join(' ')}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right utility controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title={lang === 'zh' ? '快捷命令面板 (⌘K)' : 'Command Palette (⌘K)'}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-code text-xs text-[#534F49] dark:text-[#A6A198] border border-[#171614]/15 dark:border-[#EFECE6]/15 hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40 hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
          >
            <Command className="w-3.5 h-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            title={lang === 'zh' ? 'Switch to English' : '切换中文'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-code text-xs text-[#534F49] dark:text-[#A6A198] border border-[#171614]/15 dark:border-[#EFECE6]/15 hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40 hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? 'EN' : '中'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title={theme === 'dark' ? (lang === 'zh' ? '切换浅色纸面' : 'Light Mode') : (lang === 'zh' ? '切换暗房剧场' : 'Darkroom Mode')}
            className="p-2 rounded-full text-[#534F49] dark:text-[#A6A198] border border-[#171614]/15 dark:border-[#EFECE6]/15 hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40 hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <a
            href="#contact"
            className="ml-1 px-4 py-1.5 rounded-full text-[13px] font-medium border border-[#171614]/25 dark:border-[#EFECE6]/25 text-[#171614] dark:text-[#EFECE6] hover:bg-[#E04F33] hover:border-[#E04F33] hover:text-white transition-all"
          >
            {lang === 'zh' ? '找我聊聊' : 'Say Hi'}
          </a>
        </div>
      </div>
    </header>
  );
};
