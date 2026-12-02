import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Eye, FileText, Terminal as TerminalIcon, Upload, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { useTheme } from '../context/ThemeContext';
import { MagneticButton, TiltSpotlightCard } from '../components/MotionPrimitives';

interface TerminalLine {
  id: string;
  kind: 'input' | 'output' | 'error';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 'init-1',
    kind: 'output',
    text: 'BASAVARAJ interactive shell — type "help" to view available commands.',
  },
];

export function ResumeTerminalSection() {
  const {
    resumePdfUrl,
    resumeFileName,
    setLocalResumePdf,
    clearLocalResumePdf,
    skills,
    projects,
    achievements,
  } = usePortfolioStore();
  const { setTheme } = useTheme();
  const prefersReduced = useReducedMotion() ?? false;

  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (!showResumeModal) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowResumeModal(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [showResumeModal]);

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setResumeNotice('Please choose a PDF file (.pdf).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLocalResumePdf(reader.result, file.name);
        setResumeNotice(`Loaded "${file.name}" for local preview & download.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleViewResume = () => {
    if (!resumePdfUrl) {
      setResumeNotice(
        'No resume PDF is attached yet. Upload a PDF below to preview, or add /public/Basavaraj_Resume.pdf and set resume.pdfUrl in src/data/portfolioData.ts.',
      );
      return;
    }
    setShowResumeModal(true);
  };

  const handleDownloadResume = () => {
    if (!resumePdfUrl) {
      setResumeNotice(
        'No resume PDF is attached yet. Place your PDF in /public and link it in src/data/portfolioData.ts.',
      );
      return;
    }
    const a = document.createElement('a');
    a.href = resumePdfUrl;
    a.download = resumeFileName;
    a.click();
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const pushLines = (outText: string, kind: 'output' | 'error' = 'output') => {
      setLines((prev) => [
        ...prev,
        { id: `in-${Date.now()}-${Math.random()}`, kind: 'input', text: `basavaraj@portfolio:~$ ${trimmed}` },
        { id: `out-${Date.now()}-${Math.random()}`, kind, text: outText },
      ]);
    };

    switch (cmd) {
      case 'help':
        pushLines(
          [
            'Available commands:',
            '  help         List available commands',
            '  about        Show profile summary',
            '  education    Show university & specialization',
            '  skills       List technical skills',
            '  projects     List added projects',
            '  achievements List sports & tournament honors',
            '  theme <id>   Switch theme: sunset | lavender | emerald | skywave | butter',
            '  contact      Show email & contact jump',
            '  clear        Clear terminal output',
          ].join('\n'),
        );
        break;
      case 'about':
        pushLines(
          `${portfolioData.brand.fullName}\n${portfolioData.brand.roleLine}\n${portfolioData.brand.college} — ${portfolioData.brand.course}`,
        );
        break;
      case 'education':
        pushLines(
          portfolioData.education
            .map((e) => `${e.institution} — ${e.course} (${e.specialization})`)
            .join('\n'),
        );
        break;
      case 'skills':
        pushLines(skills.map((s) => `- ${s.name} [${s.category}]`).join('\n'));
        break;
      case 'projects':
        if (projects.length === 0) {
          pushLines('No projects added yet. Open Owner Studio from the footer or Ctrl+K to add projects.');
        } else {
          pushLines(
            projects
              .map((p, i) => `${i + 1}. ${p.title} (${p.category}) — ${p.shortDescription}`)
              .join('\n'),
          );
        }
        break;
      case 'achievements':
        pushLines(achievements.map((a) => `- ${a.title}: ${a.level} ${a.placement}`).join('\n'));
        break;
      case 'theme':
        if (arg === 'sunset' || arg === 'sunset-bloom') {
          setTheme('sunset-bloom');
          pushLines('Theme switched to Sunset Bloom.');
        } else if (arg === 'lavender' || arg === 'lavender-dream') {
          setTheme('lavender-dream');
          pushLines('Theme switched to Lavender Dream.');
        } else if (arg === 'emerald' || arg === 'emerald-luxe') {
          setTheme('emerald-luxe');
          pushLines('Theme switched to Emerald Luxe.');
        } else if (arg === 'skywave' || arg === 'sky') {
          setTheme('skywave');
          pushLines('Theme switched to Skywave.');
        } else if (arg === 'butter' || arg === 'butter-pop') {
          setTheme('butter-pop');
          pushLines('Theme switched to Butter Pop.');
        } else {
          pushLines('Usage: theme sunset | lavender | emerald | skywave | butter', 'error');
        }
        break;
      case 'contact':
        pushLines(`Email: ${portfolioData.contact.email}\nScroll to #contact for the inquiry form.`);
        break;
      default:
        pushLines(`Command not found: "${cmd}". Type "help" for available commands.`, 'error');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <section
      id="resume"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Subtle Studio Grid & Split Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="bg-editorial-grid absolute inset-0 opacity-45"
          style={{
            maskImage:
              'radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 75% at 50% 50%, black 35%, transparent 100%)',
          }}
        />
        <div
          className="absolute -left-24 top-16 h-80 w-80 rounded-full opacity-70 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 16s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -right-20 bottom-12 h-80 w-80 rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 18s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Resume Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <TiltSpotlightCard
              maxTilt={2}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 space-y-6"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Subtle Decorative Sheet Wireframe Corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 140"
                fill="none"
                className="pointer-events-none absolute -right-4 -top-4 h-32 w-28 opacity-25 transition-transform duration-500 group-hover:scale-105"
              >
                <rect
                  x="16"
                  y="16"
                  width="88"
                  height="112"
                  rx="12"
                  stroke="var(--accent-border)"
                  strokeWidth="1.2"
                />
                <line x1="32" y1="42" x2="88" y2="42" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="32" y1="58" x2="78" y2="58" stroke="var(--border-subtle)" strokeWidth="1.2" />
                <line x1="32" y1="74" x2="84" y2="74" stroke="var(--border-subtle)" strokeWidth="1.2" />
              </svg>

              <div className="relative z-20 space-y-4">
                <p
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  12. Resume
                </p>
                <h2 className="font-display text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                  Curriculum Vitae &amp; PDF Preview
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {resumePdfUrl
                    ? `Active document: ${resumeFileName}`
                    : 'No static resume PDF is linked yet. Attach your own PDF file below or add one to /public.'}
                </p>

                {!resumePdfUrl && (
                  <div
                    className="rounded-2xl border p-4 text-xs leading-relaxed space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Permanent Setup Instructions
                    </div>
                    <p>
                      1. Place your PDF inside <code className="font-mono-code">public/Basavaraj_Resume.pdf</code>
                    </p>
                    <p>
                      2. Set <code className="font-mono-code">resume.pdfUrl = &apos;/Basavaraj_Resume.pdf&apos;</code> in{' '}
                      <code className="font-mono-code">src/data/portfolioData.ts</code>
                    </p>
                  </div>
                )}

                {resumeNotice && (
                  <div
                    role="status"
                    className="rounded-xl border px-3.5 py-2.5 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {resumeNotice}
                  </div>
                )}
              </div>

              <div className="relative z-20 space-y-3 pt-2">
                <div className="flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={handleViewResume}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-contrast-text)',
                    }}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Resume</span>
                  </MagneticButton>

                  <MagneticButton
                    strength={0.14}
                    onClick={handleDownloadResume}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </MagneticButton>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <input
                    ref={pdfInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfUpload}
                    className="sr-only"
                    aria-label="Upload resume PDF for preview"
                  />
                  <button
                    type="button"
                    onClick={() => pdfInputRef.current?.click()}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium underline underline-offset-4 cursor-pointer transition-opacity hover:opacity-75"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Load local PDF to preview</span>
                  </button>
                  {resumePdfUrl && resumePdfUrl.startsWith('data:') && (
                    <button
                      type="button"
                      onClick={() => {
                        clearLocalResumePdf();
                        setResumeNotice('Cleared local PDF preview.');
                      }}
                      className="text-xs underline underline-offset-4 cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Clear preview
                    </button>
                  )}
                </div>
              </div>
            </TiltSpotlightCard>
          </motion.div>

          {/* Interactive Developer Terminal */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-2.5 text-xs font-semibold">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <TerminalIcon className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                </span>
                <span style={{ color: 'var(--text-primary)' }}>Interactive Terminal</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {['help', 'about', 'skills', 'projects', 'clear'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className="font-mono-code rounded-lg border px-2.5 py-1 text-[11px] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {quick}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={scrollBoxRef}
              className="font-mono-code h-72 flex-1 overflow-y-auto p-5 text-xs leading-relaxed space-y-3"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              {lines.map((line) => (
                <motion.pre
                  key={line.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="whitespace-pre-wrap break-words font-mono-code"
                  style={{
                    color:
                      line.kind === 'input'
                        ? 'var(--accent-primary)'
                        : line.kind === 'error'
                        ? '#dc2626'
                        : 'var(--text-secondary)',
                  }}
                >
                  {line.text}
                </motion.pre>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="flex items-center gap-2 border-t px-5 py-3"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="font-mono-code text-xs font-semibold shrink-0" style={{ color: 'var(--accent-primary)' }}>
                $
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (help, about, skills, theme sunset, clear)..."
                aria-label="Terminal command input"
                className="font-mono-code w-full bg-transparent text-xs outline-none"
                style={{ color: 'var(--text-primary)' }}
              />
              <button
                type="submit"
                className="rounded-lg border px-3 py-1.5 text-xs font-semibold shrink-0 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                Run
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Inline Resume PDF Viewer Modal */}
      <AnimatePresence>
        {showResumeModal && resumePdfUrl && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Preview"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setShowResumeModal(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-6 py-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <FileText className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                  <span>{resumeFileName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-contrast-text)',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResumeModal(false)}
                    aria-label="Close resume viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                title="Resume PDF"
                src={resumePdfUrl}
                className="h-full w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
