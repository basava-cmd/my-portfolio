import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, ExternalLink, FolderKanban, Github, Layers } from 'lucide-react';
import { usePortfolioStore } from '../context/PortfolioStoreContext';
import { ProjectItem } from '../data/portfolioData';
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal';
import { MagneticButton, TiltSpotlightCard } from '../components/MotionPrimitives';

const PROJECT_FILTERS: Array<'All' | ProjectItem['category']> = [
  'All',
  'Web',
  'AI & ML',
  'Mobile',
  'Systems',
  'Other',
];

export function ProjectsSection() {
  const { projects } = usePortfolioStore();
  const prefersReduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<'All' | ProjectItem['category']>('All');
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [-40, 44]);

  const filtered =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative border-b py-20 lg:py-28 theme-transition overflow-hidden"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Subtle Parallax Studio Grid & Luminous Spotlight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="bg-editorial-grid absolute inset-0 opacity-55"
          style={{
            maskImage:
              'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
        />
        <motion.div
          style={{ y: prefersReduced ? 0 : orbY }}
          className="absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full opacity-70 blur-3xl"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
            }}
          />
        </motion.div>
        <div
          className="absolute -right-24 bottom-12 h-80 w-80 rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-secondary-soft) 0%, transparent 74%)',
            animation: prefersReduced ? undefined : 'ambient-float-reverse 17s ease-in-out infinite',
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
              05. My Projects
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              Selected{' '}
              <span
                className="font-serif-editorial italic font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                works
              </span>{' '}
              &amp; case studies.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Only verified personal builds added through Portfolio Studio appear in this public showcase.
          </p>
        </motion.div>

        {/* Interactive Category Tabs when projects exist */}
        {projects.length > 0 && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border p-1"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
            role="tablist"
            aria-label="Filter projects"
          >
            {PROJECT_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className="relative min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    color: active ? 'var(--accent-contrast-text)' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-active"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                  <span className="relative z-10">
                    {cat === 'All' ? `All (${projects.length})` : cat}
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {projects.length === 0 ? (
            <motion.div
              key="empty-public"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltSpotlightCard
                maxTilt={2}
                className="overflow-hidden rounded-3xl border"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Decorative Isometric Frame Wireframe in Corner */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  fill="none"
                  className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 opacity-25"
                >
                  <circle cx="130" cy="130" r="95" stroke="var(--accent-border)" strokeWidth="1" />
                  <circle
                    cx="130"
                    cy="130"
                    r="64"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <rect
                    x="78"
                    y="78"
                    width="104"
                    height="104"
                    rx="18"
                    stroke="var(--accent-border)"
                    strokeWidth="1"
                    transform="rotate(14 130 130)"
                  />
                </svg>

                <div className="relative z-20 grid grid-cols-1 items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-3">
                    <div
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <FolderKanban className="h-4 w-4" aria-hidden="true" />
                      <span>Projects Showcase</span>
                    </div>
                    <h3
                      className="font-display text-2xl font-bold sm:text-3xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      No projects published yet.
                    </h3>
                    <p
                      className="text-sm leading-relaxed max-w-xl"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      This portfolio intentionally avoids invented placeholder projects. Verified builds,
                      screenshots, and case studies added by Basavaraj will appear here automatically.
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <div
                      className="rounded-2xl border p-6 space-y-2.5 text-xs leading-relaxed backdrop-blur-xs"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <div
                        className="font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Portfolio Owner Access
                      </div>
                      <p>
                        Open <strong>Owner Studio</strong> from the footer or press{' '}
                        <code className="font-mono-code">Ctrl+K</code> to add, edit, or organize projects with
                        cover images, screenshots, features, and links.
                      </p>
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ) : filtered.length === 0 ? (
            <motion.div
              key="empty-filter"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              className="rounded-2xl border p-10 text-center space-y-2"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                No projects in {filter} yet
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Select another category filter to view published builds.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={filter}
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {filtered.map((project, idx) => {
                const reverseOrder = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{ duration: 0.58, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <TiltSpotlightCard
                      maxTilt={2.6}
                      className="group overflow-hidden rounded-3xl border"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        boxShadow: 'var(--shadow-card)',
                      }}
                    >
                      <div className="relative z-20 grid grid-cols-1 items-stretch lg:grid-cols-12">
                        <button
                          type="button"
                          data-cursor-label="View"
                          onClick={() => setActiveCaseStudy(project)}
                          aria-label={`Open case study for ${project.title}`}
                          className={`relative lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[390px] overflow-hidden text-left cursor-pointer border-b lg:border-b-0 ${
                            reverseOrder ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                          }`}
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-secondary)',
                          }}
                        >
                          {project.coverImage ? (
                            <>
                              <img
                                src={project.coverImage}
                                alt={`${project.title} showcase cover`}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                              />
                            </>
                          ) : (
                            <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center">
                              <Layers
                                className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                                style={{ color: 'var(--accent-primary)' }}
                              />
                              <span
                                className="font-serif-editorial italic text-2xl font-semibold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {project.title}
                              </span>
                            </div>
                          )}
                        </button>

                        <div
                          className={`lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 space-y-6 ${
                            reverseOrder ? 'lg:order-1' : ''
                          }`}
                        >
                          <div className="space-y-4">
                            <div
                              className="flex flex-wrap items-center gap-2 text-xs"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <span
                                className="font-mono-code font-semibold"
                                style={{ color: 'var(--accent-primary)' }}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">/</span>
                              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                                {project.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.status}</span>
                              {project.dateYear && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{project.dateYear}</span>
                                </>
                              )}
                            </div>

                            <h3
                              className="font-display text-2xl font-bold sm:text-3xl"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {project.title}
                            </h3>

                            <p
                              className="text-sm leading-relaxed sm:text-base"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {project.shortDescription}
                            </p>

                            {project.tags.length > 0 && (
                              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                                {project.tags.join(' · ')}
                              </div>
                            )}

                            {project.features && project.features.length > 0 && (
                              <div
                                className="space-y-2 border-t pt-4"
                                style={{ borderColor: 'var(--border-subtle)' }}
                              >
                                <div
                                  className="text-[11px] font-semibold uppercase tracking-wider"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  Highlights
                                </div>
                                <ul className="space-y-1.5">
                                  {project.features.slice(0, 3).map((feat, fIdx) => (
                                    <li
                                      key={fIdx}
                                      className="flex items-start gap-2.5 text-xs leading-relaxed"
                                      style={{ color: 'var(--text-secondary)' }}
                                    >
                                      <span
                                        className="font-mono-code font-semibold shrink-0"
                                        style={{ color: 'var(--accent-primary)' }}
                                      >
                                        0{fIdx + 1}
                                      </span>
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <div
                            className="flex flex-wrap items-center justify-between gap-3 border-t pt-5"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <MagneticButton
                              onClick={() => setActiveCaseStudy(project)}
                              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
                              style={{
                                backgroundColor: 'var(--accent-primary)',
                                color: 'var(--accent-contrast-text)',
                              }}
                            >
                              <span>View Case Study</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </MagneticButton>

                            <div className="flex items-center gap-2">
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
                                  style={{
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                  }}
                                >
                                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>GitHub</span>
                                </a>
                              )}

                              {project.liveDemoUrl && (
                                <a
                                  href={project.liveDemoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
                                  style={{
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                  }}
                                >
                                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Live Demo</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltSpotlightCard>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectCaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
