import { useEffect } from 'react';
import { FileCode2, RotateCcw, X } from 'lucide-react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

interface EditGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function EditGuideModal({ open, onClose }: EditGuideModalProps) {
  const { hasLocalCustomizations, resetAllCustomizations } = usePortfolioStore();

  useEffect(() => {
    if (!open) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-guide-title"
    >
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 sm:p-8 space-y-6"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <FileCode2 className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} />
            <h3 id="edit-guide-title" className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              How to Edit &amp; Maintain Your Portfolio
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit guide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <div className="space-y-1.5">
            <h4 className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              1. Central Data &amp; Discreet Owner Studio
            </h4>
            <p>
              Permanent public defaults live in{' '}
              <code className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>src/data/portfolioData.ts</code>.
              Projects and Certificates start intentionally empty. To test or edit live in your browser (Projects, Skills, Journey, Education, Achievements, Certificates, Learning Topics, Photo, and Links), open{' '}
              <strong>Owner Studio</strong> from the footer or Command Palette (<code className="font-mono-code text-xs">Ctrl+K</code>).
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              2. Portrait Photo &amp; Resume PDF
            </h4>
            <p>
              Your portrait renders exclusively in the second section (About Me) from{' '}
              <code className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>public/images/profile.jpg</code>.
              Replace that file or preview a new photo inside Owner Studio. Drop your resume PDF into{' '}
              <code className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>public/Basavaraj_Resume.pdf</code> and update{' '}
              <code className="font-mono-code text-xs">resume.pdfUrl</code>.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              3. Five Luminous Color Themes
            </h4>
            <p>
              Sunset Bloom, Lavender Dream, Emerald Luxe, Skywave, and Butter Pop palettes and sky scene tones are defined in{' '}
              <code className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>src/styles/themes.ts</code> and{' '}
              <code className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>src/index.css</code>.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              4. Build &amp; Deploy
            </h4>
            <p>
              Run <code className="font-mono-code text-xs">npm run build</code> to produce a production static bundle in{' '}
              <code className="font-mono-code text-xs">dist/</code> for Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
            </p>
          </div>
        </div>

        {hasLocalCustomizations && (
          <div
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              You currently have browser-saved studio edits (stored in localStorage).
            </span>
            <button
              type="button"
              onClick={resetAllCustomizations}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Local Edits</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
