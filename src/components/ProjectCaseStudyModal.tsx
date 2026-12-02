import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const galleryImages = Array.from(
    new Set(
      [project.coverImage, ...(project.screenshots || [])].filter(
        (img): img is string => Boolean(img && img.trim()),
      ),
    ),
  );

  const mainImage = galleryImages[activeShotIndex] ?? galleryImages[0] ?? '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b px-6 py-4"
          style={{
            backgroundColor: 'var(--bg-glass)',
            borderColor: 'var(--border-subtle)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {project.category}
              </span>
              {project.status && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </>
              )}
              {project.dateYear && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-code">{project.dateYear}</span>
                </>
              )}
            </div>
            <h3
              id="case-study-title"
              className="font-display text-xl font-bold truncate"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          {/* Interactive Cover / Screenshot Stage */}
          <div className="space-y-3">
            <div
              className="overflow-hidden rounded-2xl border"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {mainImage ? (
                <img
                  src={mainImage}
                  alt={`${project.title} visual preview`}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 p-8 text-center">
                  <Layers className="h-8 w-8" style={{ color: 'var(--accent-primary)' }} />
                  <span
                    className="font-serif-editorial italic text-2xl font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </span>
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="flex flex-wrap gap-2.5">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    className="overflow-hidden rounded-xl border transition-opacity cursor-pointer"
                    style={{
                      borderColor: idx === activeShotIndex ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      opacity: idx === activeShotIndex ? 1 : 0.65,
                    }}
                  >
                    <img
                      src={img}
                      alt={`${project.title} thumbnail ${idx + 1}`}
                      className="h-16 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Role, Technologies & Links */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="space-y-1">
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Role &amp; Technologies
              </div>
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {project.caseStudy.role || 'Project Builder'}
              </div>
              {project.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {project.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      <span>{tag}</span>
                      {idx < project.tags.length - 1 && (
                        <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Source</span>
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast-text)',
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Full Description */}
          {(project.fullDescription || project.caseStudy.overview) && (
            <div className="space-y-2 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
              <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Full Overview
              </h4>
              <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
                {project.fullDescription || project.caseStudy.overview}
              </p>
            </div>
          )}

          {/* Features List */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
              <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Key Features
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border p-3.5 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span className="font-mono-code text-xs font-semibold mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                      0{idx + 1}
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Narrative Grid */}
          {(project.caseStudy.problemStatement ||
            project.caseStudy.objective ||
            project.caseStudy.solution ||
            project.additionalNotes) && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.caseStudy.problemStatement && (
                <div className="space-y-2">
                  <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.caseStudy.problemStatement}
                  </p>
                </div>
              )}

              {project.caseStudy.objective && (
                <div className="space-y-2">
                  <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    Objective
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.caseStudy.objective}
                  </p>
                </div>
              )}

              {project.caseStudy.solution && (
                <div className="space-y-2">
                  <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    Solution Approach
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.caseStudy.solution}
                  </p>
                </div>
              )}

              {project.additionalNotes && (
                <div className="space-y-2">
                  <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                    Additional Notes
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {project.additionalNotes}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Workflow Steps */}
          {project.caseStudy.workflow && project.caseStudy.workflow.length > 0 && (
            <div
              className="space-y-4 border-t pt-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h4 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                Project Workflow
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.caseStudy.workflow.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border p-4 space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="font-mono-code text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      Step 0{idx + 1}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
