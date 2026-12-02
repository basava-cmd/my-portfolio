import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { CertificateItem } from '../data/portfolioData';
import { TiltSpotlightCard } from '../components/MotionPrimitives';

export function CertificatesSection() {
  const { certificates } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [previewCert]);

  return (
    <section
      id="certificates"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Guilloche Seal Orbit Motif & Soft Luminous Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute -left-24 top-1/3 h-80 w-80 rounded-full opacity-70 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 18s ease-in-out infinite',
          }}
        />
        <svg
          viewBox="0 0 320 320"
          fill="none"
          className="absolute -right-24 -top-16 h-80 w-80 opacity-30"
          style={{
            animation: prefersReduced ? undefined : 'ambient-orbit-spin 64s linear infinite',
          }}
        >
          <circle
            cx="160"
            cy="160"
            r="142"
            stroke="var(--accent-border)"
            strokeWidth="1"
            strokeDasharray="6 6"
          />
          <circle cx="160" cy="160" r="108" stroke="var(--border-strong)" strokeWidth="1" />
          <circle
            cx="160"
            cy="160"
            r="72"
            stroke="var(--accent-border)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 space-y-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl space-y-3">
            <p
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              06. Certificates
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Certifications &amp;{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                verified
              </span>{' '}
              coursework.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Official credentials and verified learning records managed privately via Owner Studio.
          </p>
        </motion.div>

        {certificates.length === 0 ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltSpotlightCard
              maxTilt={2}
              className="group overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="relative z-20 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
                <div className="space-y-2 max-w-xl">
                  <div
                    className="flex items-center gap-2.5 text-sm font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>No certificates published yet</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    This credential gallery starts intentionally empty—no fabricated certificates are shown.
                    Verified credentials added through Owner Studio appear here with lightbox inspection.
                  </p>
                </div>

                {/* Subtle Architectural Certificate Seal Accent */}
                <div aria-hidden="true" className="hidden sm:flex shrink-0 items-center justify-center pr-2">
                  <div
                    className="relative flex h-16 w-16 items-center justify-center rounded-full border border-dashed"
                    style={{
                      borderColor: 'var(--accent-border)',
                      animation: prefersReduced ? undefined : 'ambient-orbit-spin 28s linear infinite',
                    }}
                  >
                    <div
                      className="h-9 w-9 rounded-full border"
                      style={{ borderColor: 'var(--border-strong)' }}
                    />
                  </div>
                </div>
              </div>
            </TiltSpotlightCard>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltSpotlightCard
                  maxTilt={3}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div className="relative z-20">
                    <button
                      type="button"
                      data-cursor-label="Inspect"
                      onClick={() => setPreviewCert(cert)}
                      className="relative block w-full aspect-[4/3] overflow-hidden border-b text-left cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                          <Award
                            className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                            style={{ color: 'var(--accent-primary)' }}
                          />
                          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                            {cert.organization}
                          </span>
                        </div>
                      )}
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                          {cert.organization}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.date}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        {cert.title}
                      </h3>
                      {cert.description && (
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {cert.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className="relative z-20 flex items-center justify-between gap-2 border-t px-5 py-3"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold cursor-pointer transition-transform duration-150 hover:translate-x-0.5"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium hover:underline"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </TiltSpotlightCard>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-preview-title"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setPreviewCert(null)}
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                className="flex items-center justify-between gap-4 border-b px-6 py-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {previewCert.organization} · {previewCert.date}
                  </div>
                  <h3
                    id="cert-preview-title"
                    className="font-display text-lg font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {previewCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                {previewCert.imageUrl ? (
                  <img
                    src={previewCert.imageUrl}
                    alt={previewCert.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[65vh] w-full rounded-2xl object-contain"
                  />
                ) : (
                  <div
                    className="flex h-64 w-full flex-col items-center justify-center gap-3 rounded-2xl border p-8 text-center"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <Award className="h-10 w-10" style={{ color: 'var(--accent-primary)' }} />
                    <p className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {previewCert.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                      Issued by {previewCert.organization} ({previewCert.date})
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {previewCert.description}
                  </p>
                  {previewCert.credentialUrl && (
                    <a
                      href={previewCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--accent-contrast-text)',
                      }}
                    >
                      <span>Open Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
