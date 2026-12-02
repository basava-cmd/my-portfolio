import { Github, Instagram, Linkedin, Mail, SlidersHorizontal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

interface FooterProps {
  onOpenCommandPalette: () => void;
  onOpenEditGuide: () => void;
  onOpenStudio: () => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onOpenCommandPalette, onOpenEditGuide, onOpenStudio }: FooterProps) {
  const { themes, themeId, setTheme } = useTheme();
  const { socials, contactEmail } = usePortfolioStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t py-14 theme-transition"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-10">
        {/* Top Row: Brand Identity + Theme Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="font-serif-editorial text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>
              {portfolioData.brand.wordmark}
            </div>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {portfolioData.brand.fullName} · {portfolioData.brand.course} · {portfolioData.brand.college}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {themes.map((t) => {
              const active = t.id === themeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: t.swatchPrimary }}
                  />
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Row: Section Links + Social & Contact Details */}
        <div
          className="flex flex-wrap items-center justify-between gap-6 border-t pt-6"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>{contactEmail}</span>
            </a>
            {socials
              .filter((s) => s.id !== 'email' && Boolean(s.url))
              .map((s) => {
                const Icon =
                  s.id === 'github' ? Github : s.id === 'linkedin' ? Linkedin : Instagram;
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span>{s.id === 'instagram' && s.handle.startsWith('@') ? s.handle : s.label}</span>
                  </a>
                );
              })}
          </div>
        </div>

        {/* Bottom Row: Copyright & Discreet Studio/Tools */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            &copy; {currentYear} {portfolioData.brand.fullName}. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex items-center gap-1.5 font-medium hover:underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Owner Studio</span>
            </button>
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hover:underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Command Palette (Ctrl+K)
            </button>
            <button
              type="button"
              onClick={onOpenEditGuide}
              className="hover:underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Edit &amp; Deploy Guide
            </button>
            <a
              href="#home"
              className="hover:underline underline-offset-4"
              style={{ color: 'var(--text-secondary)' }}
            >
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
