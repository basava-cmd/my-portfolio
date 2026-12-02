import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { TiltSpotlightCard } from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const { journey } = usePortfolioStore();
  const [activeId, setActiveId] = useState<string>(journey[0]?.id ?? '');
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const activeIndex = Math.max(
    0,
    journey.findIndex((j) => j.id === activeId),
  );
  const activeEntry = journey[activeIndex] ?? journey[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const { scrollYProgress: sectionParallax } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const compassY = useTransform(sectionParallax, [0, 1], [-28, 28]);
  const compassRotate = useTransform(sectionParallax, [0, 1], [-12, 18]);

  useEffect(() => {
    if (prefersReduced || !cardsRef.current) return;
    const ctx = gsap.context(() => {
      const items = cardsRef.current?.querySelectorAll('[data-journey-step]');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }
    }, cardsRef);

    return () => ctx.revert();
  }, [prefersReduced, journey.length]);

  return (
    <section
      ref={containerRef}
      id="journey"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Layered Atmospheric Horizon & Floating Geometric Compass Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute -left-24 top-10 h-80 w-80 rounded-full opacity-70 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 16s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -right-20 bottom-6 h-96 w-96 rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 74%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 19s ease-in-out infinite',
          }}
        />

        {/* Subtle Rotating Architectural Orbital Compass */}
        <motion.div
          style={{
            y: prefersReduced ? 0 : compassY,
            rotate: prefersReduced ? 0 : compassRotate,
          }}
          className="absolute -right-24 top-1/2 -translate-y-1/2 h-[440px] w-[440px] opacity-[0.28]"
        >
          <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
            <circle
              cx="200"
              cy="200"
              r="185"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle cx="200" cy="200" r="138" stroke="var(--accent-border)" strokeWidth="1" />
            <circle
              cx="200"
              cy="200"
              r="90"
              stroke="var(--border-strong)"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            <line x1="200" y1="10" x2="200" y2="390" stroke="var(--border-subtle)" strokeWidth="1" />
            <line x1="10" y1="200" x2="390" y2="200" stroke="var(--border-subtle)" strokeWidth="1" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
        {/* Header & Scroll-Driven Horizontal Progress Bar */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent-primary)' }}
              >
                02. Learning Journey
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
                style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
              >
                Foundations, academic{' '}
                <span
                  className="font-serif-editorial italic font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  evolution
                </span>
                , and milestones.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Select any chapter below to inspect how technical fundamentals evolved into AI &amp; ML engineering.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="h-[2px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          >
            <motion.div
              className="h-full origin-left"
              style={{
                backgroundColor: 'var(--accent-primary)',
                scaleX: prefersReduced ? 1 : progressScaleX,
              }}
            />
          </div>
        </motion.div>

        {/* Layered Interactive Stage + Horizontal Step Selector */}
        {journey.length > 0 && (
          <div ref={cardsRef} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 5 Cols: Connected Interactive Chapter Rail */}
            <div className="relative lg:col-span-5 space-y-3">
              {/* Vertical Chronology Rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[2.28rem] top-7 bottom-7 w-px"
                style={{ backgroundColor: 'var(--border-strong)' }}
              />

              {journey.map((entry) => {
                const isSelected = activeEntry?.id === entry.id;
                return (
                  <motion.button
                    key={entry.id}
                    type="button"
                    data-journey-step
                    onClick={() => setActiveId(entry.id)}
                    whileHover={prefersReduced ? undefined : { x: 4 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-elevated)' : 'var(--bg-glass)',
                      borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      boxShadow: isSelected ? 'var(--shadow-card)' : 'none',
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="journey-active-glow"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl"
                        style={{
                          boxShadow: 'inset 0 0 0 1px var(--accent-border)',
                          background:
                            'linear-gradient(120deg, var(--accent-soft) 0%, transparent 55%)',
                        }}
                      />
                    )}

                    <span
                      className="relative z-10 font-mono-code flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: isSelected ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                        borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-strong)',
                        color: isSelected ? 'var(--accent-contrast-text)' : 'var(--accent-primary)',
                      }}
                    >
                      {entry.stage}
                    </span>

                    <div className="relative z-10 min-w-0 space-y-1">
                      <div
                        className="flex flex-wrap items-center gap-2 text-[11px] font-medium"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span
                          style={{
                            color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                          }}
                        >
                          {entry.timeframe}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize">{entry.type}</span>
                      </div>
                      <h3
                        className="font-display text-base font-bold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {entry.title}
                      </h3>
                      <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                        {entry.organization}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Right 7 Cols: Elevated Spatial Milestone Reader */}
            <div className="lg:col-span-7">
              <TiltSpotlightCard
                maxTilt={2.2}
                className="h-full overflow-hidden rounded-3xl border"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Decorative Top-Right Orbital Arc Inside Reader */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 180"
                  fill="none"
                  className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 opacity-35"
                >
                  <circle cx="130" cy="50" r="85" stroke="var(--accent-border)" strokeWidth="1" />
                  <circle
                    cx="130"
                    cy="50"
                    r="58"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />
                </svg>

                <AnimatePresence mode="wait">
                  {activeEntry && (
                    <motion.div
                      key={activeEntry.id}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }
                      }
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={
                        prefersReduced
                          ? undefined
                          : { opacity: 0, y: -10, filter: 'blur(3px)' }
                      }
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-20 flex h-full flex-col justify-between p-7 sm:p-10 space-y-8"
                    >
                      <div className="space-y-5">
                        <div
                          className="flex flex-wrap items-center justify-between gap-3 border-b pb-5"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          <span
                            className="font-mono-code text-xs font-semibold uppercase tracking-wider"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            Chapter {activeEntry.stage} · {activeEntry.type}
                          </span>
                          <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                            {activeEntry.timeframe}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                            {activeEntry.organization}
                          </div>
                          <h3
                            className="font-display text-2xl font-bold sm:text-3xl leading-tight"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {activeEntry.title}
                          </h3>
                        </div>

                        <p
                          className="text-base leading-relaxed sm:text-[1.06rem]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {activeEntry.summary}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div
                          aria-hidden="true"
                          className="h-[2px] w-full overflow-hidden rounded-full"
                          style={{ backgroundColor: 'var(--border-subtle)' }}
                        >
                          <motion.div
                            className="h-full origin-left"
                            animate={{
                              scaleX: (activeIndex + 1) / Math.max(1, journey.length),
                            }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          />
                        </div>

                        <div
                          className="flex items-center justify-between text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <span>
                            Step {activeEntry.stage} of {String(journey.length).padStart(2, '0')}
                          </span>
                          <span>Editable via Owner Studio</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </TiltSpotlightCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
