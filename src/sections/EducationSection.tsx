import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { TiltSpotlightCard } from '../components/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const { education } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  useEffect(() => {
    if (prefersReduced || !listRef.current) return;
    const ctx = gsap.context(() => {
      const cards = listRef.current?.querySelectorAll('[data-edu-card]');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 78%',
              once: true,
            },
          },
        );
      }
    }, listRef);

    return () => ctx.revert();
  }, [prefersReduced, education.length]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Architectural Editorial Grid & Subtle Luminous Horizon Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <motion.div
          style={{ y: prefersReduced ? 0 : gridY }}
          className="bg-editorial-grid absolute -inset-y-10 inset-x-0 opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 85% 18%, var(--accent-soft) 0%, transparent 70%), radial-gradient(ellipse 55% 45% at 15% 88%, var(--accent-secondary-soft) 0%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 border-b pb-8 lg:flex-row lg:items-end"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="space-y-3 max-w-2xl">
            <p
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              03. Education
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Academic foundation in{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                Computer Science &amp; AI
              </span>
              .
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            From Diploma fundamentals to B.Tech specialization in Artificial Intelligence &amp; Machine Learning.
          </p>
        </motion.div>

        <div ref={listRef} className="space-y-8">
          {education.map((edu, idx) => (
            <div key={edu.id} data-edu-card>
              <TiltSpotlightCard
                maxTilt={2}
                className="group overflow-hidden rounded-3xl border"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Architectural Corner Draft Curves */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 160"
                  fill="none"
                  className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 opacity-25 transition-transform duration-500 ease-out group-hover:scale-110"
                >
                  <rect
                    x="32"
                    y="32"
                    width="112"
                    height="112"
                    rx="24"
                    stroke="var(--accent-border)"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                  <circle cx="110" cy="110" r="38" stroke="var(--border-strong)" strokeWidth="1" />
                </svg>

                <div className="relative z-20 grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12">
                  <div
                    className="lg:col-span-5 flex flex-col justify-between gap-6 border-b pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="space-y-3">
                      <div
                        className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderColor: 'var(--accent-border)',
                          }}
                        >
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          0{idx + 1} · {edu.institution}
                        </span>
                      </div>
                      <h3
                        className="font-display text-2xl font-bold sm:text-3xl leading-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {edu.course}
                      </h3>
                      <p
                        className="font-serif-editorial italic text-lg"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {edu.specialization}
                      </p>
                    </div>

                    <div
                      className="text-xs font-mono-code font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {edu.year}
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:pl-2">
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.description}
                    </p>

                    <div
                      className="grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      {edu.highlights.map((item, hIdx) => (
                        <motion.div
                          key={item}
                          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.06 * hIdx,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-start gap-3 text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono-code text-xs font-bold mt-0.5"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            0{hIdx + 1}
                          </span>
                          <span>{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
