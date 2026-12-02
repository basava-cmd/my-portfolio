import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileCode2, Palette, Search, SlidersHorizontal, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeId } from '../styles/themes';

interface CommandItem {
  id: string;
  label: string;
  group: 'Navigation' | 'Theme' | 'Tools';
  keywords: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenEditGuide: () => void;
  onOpenStudio: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenEditGuide,
  onOpenStudio,
}: CommandPaletteProps) {
  const { setTheme, themeId, themes } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (sectionId: string) => {
    onClose();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const applyTheme = (id: ThemeId) => {
    setTheme(id);
    onClose();
  };

  const commands: CommandItem[] = useMemo(
    () => [
      { id: 'nav-home', label: 'Go to Home', group: 'Navigation', keywords: 'hero top intro', action: () => jumpTo('home') },
      { id: 'nav-about', label: 'Go to About Me', group: 'Navigation', keywords: 'bio reva profile photo', action: () => jumpTo('about') },
      { id: 'nav-journey', label: 'Go to Learning Journey', group: 'Navigation', keywords: 'timeline milestones', action: () => jumpTo('journey') },
      { id: 'nav-education', label: 'Go to Education', group: 'Navigation', keywords: 'reva btech diploma degree', action: () => jumpTo('education') },
      { id: 'nav-skills', label: 'Go to Skills & Technologies', group: 'Navigation', keywords: 'c python html css sql ai ml', action: () => jumpTo('skills') },
      { id: 'nav-projects', label: 'Go to My Projects', group: 'Navigation', keywords: 'projects case study', action: () => jumpTo('projects') },
      { id: 'nav-certificates', label: 'Go to Certificates', group: 'Navigation', keywords: 'awards credentials', action: () => jumpTo('certificates') },
      { id: 'nav-achievements', label: 'Go to Achievements & Honors', group: 'Navigation', keywords: 'chess kabaddi badminton sports', action: () => jumpTo('achievements') },
      { id: 'nav-resume', label: 'Go to Resume & Terminal', group: 'Navigation', keywords: 'cv pdf cli', action: () => jumpTo('resume') },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Navigation', keywords: 'email message connect', action: () => jumpTo('contact') },
      ...themes.map((preset) => ({
        id: `theme-${preset.id}`,
        label: `Switch Theme: ${preset.name} ${themeId === preset.id ? '(Active)' : ''}`,
        group: 'Theme' as const,
        keywords: `${preset.name.toLowerCase()} ${preset.description.toLowerCase()} theme`,
        action: () => applyTheme(preset.id),
      })),
      {
        id: 'tool-owner-studio',
        label: 'Open Portfolio Owner Studio (Add / Edit Content)',
        group: 'Tools',
        keywords: 'owner studio manage add edit delete project photo skills certificate',
        action: () => {
          onClose();
          onOpenStudio();
        },
      },
      {
        id: 'tool-edit-guide',
        label: 'Open Portfolio Edit & Deploy Guide',
        group: 'Tools',
        keywords: 'edit update github deploy data',
        action: () => {
          onClose();
          onOpenEditGuide();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [themeId, themes],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, switch among 5 themes, or open Owner Studio..."
            aria-label="Search command palette"
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              No matching commands found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              const Icon =
                item.group === 'Theme'
                  ? Palette
                  : item.id === 'tool-owner-studio'
                  ? SlidersHorizontal
                  : item.group === 'Tools'
                  ? FileCode2
                  : ArrowRight;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                    <span className="truncate font-medium">{item.label}</span>
                  </div>
                  <span className="text-[11px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2.5 text-[11px]"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span>Use ↑ ↓ to navigate · Enter to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
