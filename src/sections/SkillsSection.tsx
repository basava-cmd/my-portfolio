import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { SkillCategory } from '../data/portfolioData';
import { TechLogoIcon } from '../components/TechLogoIcon';
import { TiltSpotlightCard } from '../components/MotionPrimitives';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Web Development',
  'Database',
  'Tools',
  'AI / ML',
  'Other',
];

export function SkillsSection() {
  const { skills } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const coreSkills = filteredSkills.filter(
    (s) => s.category === 'Programming' || s.category === 'AI / ML' || s.category === 'Other',
  );
  const techTools = filteredSkills.filter(
    (s) => s.category === 'Web Development' || s.category === 'Database' || s.category === 'Tools',
  );

  return (
    <section
      id="skills"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Floating Soft Atmospheric Orbs & Subtle Micro-Dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute right-[-6rem] top-12 h-80 w-80 rounded-full opacity-75 blur-3xl"
          style={{
            background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-slow 18s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -left-20 bottom-8 h-72 w-72 rounded-full opacity-65 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 72%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 15s ease-in-out infinite',
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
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
              04. Skills &amp; Technologies
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Languages, web foundations &amp;{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                AI tooling
              </span>
              .
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Real languages, tools, and fundamentals practiced across coursework and independent builds—with zero fabricated scores.
          </p>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border p-1 shadow-xs"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
          role="tablist"
          aria-label="Skill categories"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className="relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                style={{
                  color: active ? 'var(--accent-contrast-text)' : 'var(--text-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          {filteredSkills.length === 0 ? (
            <motion.div
              key="skills-empty"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              className="rounded-2xl border p-10 text-center text-sm"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              No skills added in {selectedCategory} yet.
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategory}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              {/* Core Skills & AI Foundations */}
              {coreSkills.length > 0 && (
                <div
                  className={`${techTools.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}
                >
                  <div
                    className="flex items-center justify-between border-b pb-3"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                      Core Programming &amp; AI Foundations
                    </h3>
                    <span className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>
                      {String(coreSkills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {coreSkills.map((skill, idx) => (
                      <motion.div
                        key={skill.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.42,
                          delay: idx * 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <TiltSpotlightCard
                          maxTilt={2.5}
                          className="group flex items-center justify-between gap-4 rounded-2xl border p-5 transition-shadow duration-200 hover:shadow-md"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="relative z-20 space-y-1">
                            <div
                              className="text-[11px] font-semibold uppercase tracking-wider"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              {skill.category}
                            </div>
                            <h4
                              className="font-display text-lg font-bold"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {skill.name}
                            </h4>
                            {skill.note && (
                              <p
                                className="text-xs leading-relaxed"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {skill.note}
                              </p>
                            )}
                          </div>

                          <div
                            className="relative z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <TechLogoIcon name={skill.name} />
                          </div>
                        </TiltSpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies & Developer Stack */}
              {techTools.length > 0 && (
                <div
                  className={`${coreSkills.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}
                >
                  <div
                    className="flex items-center justify-between border-b pb-3"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                      Technologies &amp; Developer Stack
                    </h3>
                    <span className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>
                      {String(techTools.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {techTools.map((skill, idx) => (
                      <motion.div
                        key={skill.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.42,
                          delay: idx * 0.045,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <TiltSpotlightCard
                          maxTilt={3.2}
                          className="group flex h-full flex-col justify-between rounded-2xl border p-5 transition-shadow duration-200 hover:shadow-md"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="relative z-20 flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                                {skill.category}
                              </div>
                              <h4
                                className="font-display text-base font-bold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {skill.name}
                              </h4>
                            </div>
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3"
                              style={{
                                backgroundColor: 'var(--bg-secondary)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-primary)',
                              }}
                            >
                              <TechLogoIcon name={skill.name} />
                            </div>
                          </div>
                          {skill.note && (
                            <p
                              className="relative z-20 mt-3 text-xs leading-relaxed"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {skill.note}
                            </p>
                          )}
                        </TiltSpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
