import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BookOpen, Compass, Users } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { TiltSpotlightCard } from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function GrowthSection() {
  const { learningTopics, beyondCoding } = usePortfolioStore();
  const rootRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start end', 'end start'],
  });
  const waveShiftX = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.growth-soft-item', {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.growth-soft-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.growth-learn-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.growth-learn-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.growth-beyond-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.growth-beyond-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReduced, learningTopics.length, beyondCoding.length]);

  return (
    <section
      ref={rootRef}
      id="growth"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Layered Flowing Contour Lines & Ambient Horizon Blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute -right-24 top-20 h-96 w-96 rounded-full opacity-70 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 18s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -left-24 bottom-16 h-80 w-80 rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 16s ease-in-out infinite',
          }}
        />
        <motion.svg
          style={{ x: prefersReduced ? 0 : waveShiftX }}
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="absolute left-[-4%] right-[-4%] top-[36%] h-72 w-[108%] opacity-40"
        >
          <path
            d="M0 180 C 360 95, 720 265, 1080 155 C 1260 100, 1360 130, 1440 165"
            fill="none"
            stroke="var(--accent-border)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <path
            d="M0 225 C 320 150, 680 285, 1040 195 C 1240 145, 1360 175, 1440 205"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 space-y-20">
        {/* Soft Skills */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 space-y-3"
          >
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>09. Soft Skills</span>
            </div>
            <h2
              className="font-display text-3xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Collaboration,{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                clarity
              </span>
              , and steady execution.
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Interpersonal habits built through academic teamwork, competitive sports, and project builds.
            </p>
          </motion.div>

          <div
            className="growth-soft-grid lg:col-span-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t pt-6 sm:grid-cols-2 lg:border-t-0 lg:pt-0"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {portfolioData.softSkills.map((skill, idx) => (
              <div
                key={skill.name}
                className="growth-soft-item group border-b pb-5 space-y-1.5 rounded-xl px-2 -mx-2 transition-colors duration-200 hover:bg-[var(--bg-elevated)]/70"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-2.5 pt-2">
                  <span
                    className="font-mono-code inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-semibold transition-transform duration-200 group-hover:scale-110"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    {skill.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Learning (Clean visitor view — managed in Owner Studio) */}
        <div
          className="space-y-8 border-t pt-16"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-2"
          >
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>10. Currently Learning</span>
            </div>
            <h3
              className="font-display text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Active learning roadmap &amp; next milestones.
            </h3>
          </motion.div>

          <div className="growth-learn-grid grid grid-cols-1 gap-5 md:grid-cols-3">
            {learningTopics.map((item) => (
              <div key={item.id} className="growth-learn-card h-full">
                <TiltSpotlightCard
                  maxTilt={3}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 space-y-4 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div className="relative z-20 space-y-2">
                    <div
                      className="flex items-center justify-between gap-2 text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                        {item.focusArea}
                      </span>
                      <span className="font-mono-code">{item.status}</span>
                    </div>
                    <h4 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                      {item.topic}
                    </h4>
                  </div>
                  <p
                    className="relative z-20 text-xs leading-relaxed border-t pt-3"
                    style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)' }}
                  >
                    Next: {item.nextStep}
                  </p>
                </TiltSpotlightCard>
              </div>
            ))}
          </div>
        </div>

        {/* Beyond Coding */}
        <div
          className="space-y-8 border-t pt-16"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-2"
          >
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>11. Beyond Coding</span>
            </div>
            <h3
              className="font-display text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Sports, strategy, and personal interests.
            </h3>
          </motion.div>

          <div className="growth-beyond-grid grid grid-cols-1 gap-6 md:grid-cols-3">
            {beyondCoding.map((item) => (
              <div key={item.id} className="growth-beyond-card h-full">
                <TiltSpotlightCard
                  maxTilt={3}
                  className="group h-full overflow-hidden rounded-2xl border p-6 space-y-2 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-70"
                    style={{ background: 'var(--accent-soft)' }}
                  />
                  <div
                    className="relative z-20 text-xs font-semibold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {item.category}
                  </div>
                  <h4
                    className="relative z-20 font-display text-lg font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="relative z-20 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>
                </TiltSpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
