import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Menu, Palette, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface NavLink {
  id: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const { themeId, activeTheme, setTheme, themes } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [
      'home',
      'about',
      'journey',
      'education',
      'skills',
      'projects',
      'certificates',
      'achievements',
      'contact',
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setThemeOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEscape);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <header
      className="sticky top-0 z-40 w-full theme-transition border-b"
      style={{
        backgroundColor: scrolled ? 'var(--bg-glass)' : 'var(--bg-primary)',
        borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Clean single-element typographic wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="font-serif-editorial text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
          style={{ color: 'var(--text-primary)' }}
        >
          {portfolioData.brand.wordmark}
        </a>

        {/* Zone 2: Single-line navigation links with gliding active underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="group relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200"
                style={{
                  color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                }}
              >
                <span className="transition-opacity duration-150 group-hover:opacity-100">
                  {link.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px]"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 5-Theme Switcher + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-expanded={themeOpen}
              aria-haspopup="listbox"
              aria-label="Switch color theme"
              data-cursor-label="Theme"
              className="inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="flex items-center -space-x-1" aria-hidden="true">
                <span
                  className="h-3 w-3 rounded-full border"
                  style={{ backgroundColor: activeTheme.swatchPrimary, borderColor: 'var(--bg-elevated)' }}
                />
                <span
                  className="h-3 w-3 rounded-full border"
                  style={{ backgroundColor: activeTheme.swatchSecondary, borderColor: 'var(--bg-elevated)' }}
                />
              </span>
              <Palette className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              <span className="hidden sm:inline">{activeTheme.name}</span>
            </button>

            <AnimatePresence>
              {themeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label="Color theme presets"
                  className="absolute right-0 mt-2 w-72 rounded-2xl border p-2 shadow-xl"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wide"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Palette Themes (5)
                  </div>
                  <div className="space-y-1">
                    {themes.map((preset) => {
                      const selected = preset.id === themeId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setTheme(preset.id);
                            setThemeOpen(false);
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer"
                          style={{
                            backgroundColor: selected ? 'var(--accent-soft)' : 'transparent',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                              style={{
                                backgroundColor: preset.swatchBg,
                                borderColor: preset.swatchPrimary,
                              }}
                            >
                              <span className="flex items-center gap-0.5">
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: preset.swatchPrimary }}
                                />
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: preset.swatchSecondary }}
                                />
                              </span>
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold truncate">{preset.name}</div>
                              <div
                                className="text-[11px] truncate"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {preset.description}
                              </div>
                            </div>
                          </div>
                          {selected && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: 'var(--accent-primary)' }}
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t px-5 py-4 lg:hidden"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MOBILE_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="flex min-h-[44px] items-center rounded-lg border px-3.5 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                      borderColor: isActive ? 'var(--accent-border)' : 'var(--border-subtle)',
                      color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)',
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
