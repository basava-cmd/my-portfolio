import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, Copy, Github, Info, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { MagneticButton, TiltSpotlightCard } from '../components/MotionPrimitives';

export function ContactSection() {
  const { contactEmail, socials } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'needs_backend' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ribbonParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (honeypot.trim() !== '') {
      return;
    }

    if (name.trim().length < 2) {
      setStatus('error');
      setErrorText('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorText('Please provide a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setStatus('error');
      setErrorText('Please include a brief subject.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setErrorText('Please write a message of at least 10 characters.');
      return;
    }

    if (!portfolioData.contact.formEndpoint) {
      setStatus('needs_backend');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch(portfolioData.contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error('Request rejected by email endpoint');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText(
        'Could not deliver through the configured form endpoint. Please try direct email below.',
      );
    }
  };

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    subject || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    `Hi Basavaraj,\n\nFrom: ${name} (${email})\n\n${message}`,
  )}`;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden border-t py-20 lg:py-28 theme-transition"
      style={{
        borderColor: 'rgba(167, 139, 250, 0.22)',
        background:
          'linear-gradient(155deg, #f7f3ff 0%, #ede3ff 50%, #f5eeff 100%)',
      }}
    >
      {/* Soft Light Lavender Ambient Glows & Subtle Decorative Curves (Visual Backdrop Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Pastel Lilac & Pale Periwinkle Atmospheric Blooms */}
        <div
          className="absolute -left-24 -top-20 h-96 w-96 rounded-full opacity-75 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(216, 196, 255, 0.78) 0%, rgba(233, 213, 255, 0.28) 55%, transparent 75%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 16s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full opacity-70 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(243, 212, 252, 0.72) 0%, rgba(221, 214, 254, 0.3) 55%, transparent 78%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 19s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-[-6rem] left-1/3 h-80 w-96 rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 224, 255, 0.75) 0%, transparent 74%)',
          }}
        />

        {/* Subtle Lavender Dot Grid Accent */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(rgba(139, 92, 246, 0.22) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Delicate Sweeping Organic Curves, Parallax & Pastel Sparkles */}
        <motion.div
          style={{ y: prefersReduced ? 0 : ribbonParallaxY }}
          className="absolute inset-0 h-full w-full"
        >
          <motion.svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            className="h-full w-full"
            animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          >
            <defs>
              <linearGradient id="lavender-ribbon-wash" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.32" />
                <stop offset="50%" stopColor="#f3e8ff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.34" />
              </linearGradient>
            </defs>

            <path
              d="M-60,540 C260,420 560,640 920,490 C1160,390 1330,450 1510,360 L1510,720 L-60,720 Z"
              fill="url(#lavender-ribbon-wash)"
            />
            <path
              d="M-60,540 C260,420 560,640 920,490 C1160,390 1330,450 1510,360"
              fill="none"
              stroke="#c4b5fd"
              strokeOpacity="0.5"
              strokeWidth="1.6"
            />
            <path
              d="M-40,590 C310,485 620,680 980,535 C1210,445 1350,515 1510,445"
              fill="none"
              stroke="#d8b4fe"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <path
              d="M-40,145 C260,65 530,210 860,120 C1120,48 1310,130 1500,72"
              fill="none"
              stroke="#ddd6fe"
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />

            {/* Subtle Animated Four-Point Lavender Sparkle Motifs */}
            <motion.path
              d="M118 178 Q126 178 126 170 Q126 178 134 178 Q126 178 126 186 Q126 178 118 178 Z"
              fill="#c084fc"
              animate={prefersReduced ? undefined : { opacity: [0.3, 0.72, 0.3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M1290 132 Q1300 132 1300 122 Q1300 132 1310 132 Q1300 132 1300 142 Q1300 132 1290 132 Z"
              fill="#a78bfa"
              animate={prefersReduced ? undefined : { opacity: [0.35, 0.78, 0.35] }}
              transition={{ duration: 5.2, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M1350 565 Q1358 565 1358 557 Q1358 565 1366 565 Q1358 565 1358 573 Q1358 565 1350 565 Z"
              fill="#f0abfc"
              animate={prefersReduced ? undefined : { opacity: [0.32, 0.75, 0.32] }}
              transition={{ duration: 4.8, delay: 2.0, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="96" cy="590" r="5" fill="#ddd6fe" fillOpacity="0.72" />
            <circle cx="1325" cy="215" r="4" fill="#e9d5ff" fillOpacity="0.82" />
          </motion.svg>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Editorial Closing Pitch & Direct Channels */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-3">
              <p
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent-primary)' }}
              >
                13. Contact
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
                style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
              >
                Have an idea? Let&apos;s build something{' '}
                <span
                  className="font-serif-editorial italic font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  meaningful
                </span>
                .
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Open to internship opportunities, academic project collaborations, and connecting
                with fellow developers and engineers.
              </p>
            </div>

            <div
              className="space-y-4 border-t pt-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-between gap-3 rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="block truncate text-sm font-semibold hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {contactEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor-label="Copy"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold shrink-0 transition-transform duration-150 active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </motion.div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {socials
                  .filter((s) => s.id !== 'email')
                  .map((social, idx) => {
                    const Icon =
                      social.id === 'github'
                        ? Github
                        : social.id === 'linkedin'
                        ? Linkedin
                        : Instagram;
                    return social.url ? (
                      <motion.a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label="Open"
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: 0.08 + idx * 0.05 }}
                        whileHover={prefersReduced ? undefined : { y: -3 }}
                        className="flex min-h-[48px] items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-sm font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                        <span className="truncate">
                          {social.id === 'instagram' && social.handle.startsWith('@')
                            ? social.handle
                            : social.label}
                        </span>
                      </motion.a>
                    ) : (
                      <div
                        key={social.id}
                        className="flex min-h-[48px] items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{social.label}</span>
                        </span>
                        <span className="text-[11px] whitespace-nowrap">Add in Studio</span>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowSetupGuide((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showSetupGuide ? 'Hide email backend instructions' : 'How to connect a live email service'}</span>
              </button>

              {showSetupGuide && (
                <div
                  className="mt-3 rounded-2xl border p-4 text-xs leading-relaxed space-y-1.5"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Connect Formspree / Web3Forms / Custom API
                  </p>
                  <p>
                    1. Create a free form endpoint (e.g. Formspree:{' '}
                    <code className="font-mono-code">https://formspree.io/f/your-id</code>).
                  </p>
                  <p>
                    2. Set <code className="font-mono-code">contact.formEndpoint</code> inside{' '}
                    <code className="font-mono-code">src/data/portfolioData.ts</code>.
                  </p>
                  <p>3. Redeploy — this form will automatically POST JSON with honeypot spam filtering.</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Validated Contact Form with Spatial Framing */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <TiltSpotlightCard
              maxTilt={1.8}
              className="overflow-hidden rounded-3xl border"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-20 p-6 sm:p-8 space-y-5"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Leave blank</label>
                  <input
                    id="website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship inquiry, collaboration, or project question"
                    className="w-full rounded-xl border px-4 py-3 text-sm transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full rounded-xl border px-4 py-3 text-sm transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border px-4 py-3 text-xs font-medium"
                    style={{
                      backgroundColor: 'rgba(220, 38, 38, 0.08)',
                      borderColor: 'rgba(220, 38, 38, 0.35)',
                      color: '#b91c1c',
                    }}
                  >
                    Validation Error: {errorText}
                  </div>
                )}

                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl border px-4 py-3 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    Message Delivered: Thank you for reaching out. Your note has been sent.
                  </div>
                )}

                {status === 'needs_backend' && (
                  <div
                    role="status"
                    className="space-y-3 rounded-2xl border p-4 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Backend email endpoint not configured yet
                    </p>
                    <p>
                      Validation passed, and this form does not fake delivery without a real
                      backend. Send directly via your email client below or add a Formspree endpoint
                      in <code className="font-mono-code">src/data/portfolioData.ts</code>.
                    </p>
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--accent-contrast-text)',
                      }}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Pre-filled Email Draft</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Honeypot spam check active
                  </span>
                  <MagneticButton
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold disabled:opacity-60 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-contrast-text)',
                    }}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                  </MagneticButton>
                </div>
              </form>
            </TiltSpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
