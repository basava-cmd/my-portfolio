import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { Medal, Trophy } from 'lucide-react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
  const { achievements } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || !listRef.current) return;
    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll('[data-achievement-row]');
      if (rows && rows.length > 0) {
        gsap.fromTo(
          rows,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 80%',
              once: true,
            },
          },
        );
      }
    }, listRef);

    return () => ctx.revert();
  }, [prefersReduced, achievements.length]);

  return (
    <section
      id="achievements"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Subtle Podium Spotlight & Sweeping Ribbon Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute left-12 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full opacity-75 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 16s ease-in-out infinite',
          }}
        />
        <div
          className="absolute right-8 top-12 h-64 w-64 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 74%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 18s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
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
              07. Achievements
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Competitive discipline across{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                strategy &amp; sport
              </span>
              .
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Honors earned at Taluk and District levels that reinforce focus, tactical clarity, and teamwork.
          </p>
        </motion.div>

        {achievements.length === 0 ? (
          <div
            className="rounded-2xl border p-8 text-center text-sm"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            No achievements listed yet. Add entries inside Owner Studio.
          </div>
        ) : (
          <div
            ref={listRef}
            className="divide-y border-y"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            {achievements.map((item) => (
              <motion.div
                key={item.id}
                data-achievement-row
                whileHover={prefersReduced ? undefined : { x: 6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group relative grid grid-cols-1 items-center gap-6 py-7 px-3 sm:px-5 rounded-2xl transition-colors duration-200 hover:bg-[var(--bg-elevated)] sm:grid-cols-12"
              >
                <div className="sm:col-span-3 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {item.placement.includes('1st') ? (
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Medal className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div
                      className="font-serif-editorial italic text-2xl font-semibold transition-transform duration-200 group-hover:scale-[1.03] origin-left"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {item.placement}
                    </div>
                    <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {item.level}
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    {item.category} · {item.discipline}
                  </div>
                  <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                </div>

                <p className="sm:col-span-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
