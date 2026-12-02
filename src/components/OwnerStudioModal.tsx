import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  Code2,
  FolderKanban,
  GraduationCap,
  ImagePlus,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Trophy,
  User,
  X,
} from 'lucide-react';
import {
  AchievementCategory,
  AchievementItem,
  CertificateItem,
  EducationEntry,
  JourneyEntry,
  LearningItem,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';
import { usePortfolioStore } from '../context/PortfolioStoreContext';

type StudioTab =
  | 'projects'
  | 'profile'
  | 'skills'
  | 'journey'
  | 'achievements'
  | 'certificates'
  | 'learning';

interface OwnerStudioModalProps {
  open: boolean;
  onClose: () => void;
}

const TABS: { id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'profile', label: 'Profile & Photo', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'journey', label: 'Journey & Edu', icon: GraduationCap },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'learning', label: 'Learning', icon: BookOpen },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Web Development',
  'Database',
  'Tools',
  'AI / ML',
  'Other',
];

const PROJECT_CATEGORIES: ProjectItem['category'][] = [
  'Web',
  'AI & ML',
  'Mobile',
  'Systems',
  'Other',
];

const PROJECT_STATUSES: ProjectItem['status'][] = ['Completed', 'In Progress', 'Prototype'];

const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'Chess',
  'Sports',
  'Academic',
  'Competition',
  'Other',
];

function readFileAsDataUrl(file: File, onLoaded: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoaded(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

const inputStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-primary)',
  borderColor: 'var(--border-subtle)',
  color: 'var(--text-primary)',
};

export function OwnerStudioModal({ open, onClose }: OwnerStudioModalProps) {
  const store = usePortfolioStore();
  const [activeTab, setActiveTab] = useState<StudioTab>('projects');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open, onClose]);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-studio-title"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {/* Top Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div>
            <div
              className="text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              Portfolio Owner Studio
            </div>
            <h2
              id="owner-studio-title"
              className="font-display text-xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              Manage Portfolio Content
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {store.hasLocalCustomizations && (
              <button
                type="button"
                onClick={() => {
                  store.resetAllCustomizations();
                  notify('Reset browser-local edits back to src/data/portfolioData.ts defaults.');
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Local Edits</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Studio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Honest Storage & Auth Disclosure */}
        <div
          className="flex flex-wrap items-start gap-2.5 border-b px-5 py-3 text-xs leading-relaxed sm:px-7"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <ShieldAlert
            className="h-4 w-4 shrink-0 mt-0.5"
            style={{ color: 'var(--accent-primary)' }}
            aria-hidden="true"
          />
          <p>
            <strong style={{ color: 'var(--text-primary)' }}>Browser-local preview storage:</strong>{' '}
            Changes made in this studio are saved to your browser&apos;s <code className="font-mono-code">localStorage</code>{' '}
            and do not use server authentication or a remote database. Update{' '}
            <code className="font-mono-code">src/data/portfolioData.ts</code> and{' '}
            <code className="font-mono-code">public/images/profile.jpg</code> to publish permanent defaults.
          </p>
        </div>

        {/* Tab Bar */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto border-b px-5 py-2.5 sm:px-7 shrink-0"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                  color: active ? 'var(--accent-contrast-text)' : 'var(--text-secondary)',
                  border: active ? '1px solid transparent' : '1px solid var(--border-subtle)',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {statusMessage && (
          <div
            role="status"
            className="flex items-center gap-2 border-b px-5 py-2.5 text-xs font-medium sm:px-7"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent-primary)',
            }}
          >
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Scrollable Studio Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {activeTab === 'projects' && <ProjectsManager onNotify={notify} />}
          {activeTab === 'profile' && <ProfileManager onNotify={notify} />}
          {activeTab === 'skills' && <SkillsManager onNotify={notify} />}
          {activeTab === 'journey' && <JourneyAndEduManager onNotify={notify} />}
          {activeTab === 'achievements' && <AchievementsManager onNotify={notify} />}
          {activeTab === 'certificates' && <CertificatesManager onNotify={notify} />}
          {activeTab === 'learning' && <LearningManager onNotify={notify} />}
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. PROJECTS MANAGER                                                        */
/* -------------------------------------------------------------------------- */

function ProjectsManager({ onNotify }: { onNotify: (m: string) => void }) {
  const { projects, addProject, updateProject, deleteProject } = usePortfolioStore();
  const coverInputRef = useRef<HTMLInputElement>(null);
  const shotsInputRef = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectItem['category']>('AI & ML');
  const [status, setStatus] = useState<ProjectItem['status']>('Completed');
  const [dateYear, setDateYear] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [screenshots, setScreenshots] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [featureDraft, setFeatureDraft] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [role, setRole] = useState('Project Builder');
  const [problemStatement, setProblemStatement] = useState('');
  const [solution, setSolution] = useState('');
  const [workflowText, setWorkflowText] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('AI & ML');
    setStatus('Completed');
    setDateYear('');
    setShortDescription('');
    setFullDescription('');
    setCoverImage('');
    setScreenshots([]);
    setTags([]);
    setTagDraft('');
    setFeatures([]);
    setFeatureDraft('');
    setGithubUrl('');
    setLiveDemoUrl('');
    setRole('Project Builder');
    setProblemStatement('');
    setSolution('');
    setWorkflowText('');
    setAdditionalNotes('');
  };

  const loadForEdit = (p: ProjectItem) => {
    setEditingId(p.id);
    setTitle(p.title);
    setCategory(p.category);
    setStatus(p.status);
    setDateYear(p.dateYear);
    setShortDescription(p.shortDescription);
    setFullDescription(p.fullDescription);
    setCoverImage(p.coverImage);
    setScreenshots(p.screenshots || []);
    setTags(p.tags || []);
    setFeatures(p.features || []);
    setGithubUrl(p.githubUrl || '');
    setLiveDemoUrl(p.liveDemoUrl || '');
    setRole(p.caseStudy.role || '');
    setProblemStatement(p.caseStudy.problemStatement || '');
    setSolution(p.caseStudy.solution || '');
    setWorkflowText((p.caseStudy.workflow || []).join('\n'));
    setAdditionalNotes(p.additionalNotes || '');
  };

  const addTag = () => {
    const clean = tagDraft.trim();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagDraft('');
  };

  const addFeature = () => {
    const clean = featureDraft.trim();
    if (!clean) return;
    setFeatures((prev) => [...prev, clean]);
    setFeatureDraft('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDescription.trim()) return;

    const workflow = workflowText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: ProjectItem = {
      id: editingId || `proj-${Date.now()}`,
      title: title.trim(),
      category,
      status,
      dateYear: dateYear.trim(),
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription.trim() || shortDescription.trim(),
      coverImage,
      screenshots,
      tags,
      features,
      githubUrl: githubUrl.trim(),
      liveDemoUrl: liveDemoUrl.trim(),
      additionalNotes: additionalNotes.trim() || undefined,
      caseStudy: {
        overview: fullDescription.trim() || shortDescription.trim(),
        problemStatement: problemStatement.trim(),
        objective: shortDescription.trim(),
        solution: solution.trim(),
        role: role.trim() || 'Project Builder',
        challenges: [],
        workflow,
        futureImprovements: [],
      },
    };

    if (editingId) {
      updateProject(payload);
      onNotify(`Updated project "${payload.title}".`);
    } else {
      addProject(payload);
      onNotify(`Added project "${payload.title}".`);
    }
    resetForm();
  };

  return (
    <div className="space-y-8">
      {/* Existing Projects List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Published Projects ({projects.length})
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              Cancel editing &amp; create new
            </button>
          )}
        </div>

        {projects.length === 0 ? (
          <div
            className="rounded-2xl border border-dashed p-5 text-xs"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
          >
            Projects list is currently empty (zero fictional items). Add your real project below.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-start justify-between gap-3 rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {p.category} · {p.status} {p.dateYear ? `· ${p.dateYear}` : ''}
                  </div>
                  <div className="font-display text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {p.title}
                  </div>
                  <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {p.shortDescription}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => loadForEdit(p)}
                    aria-label={`Edit ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteProject(p.id);
                      if (editingId === p.id) resetForm();
                      onNotify(`Deleted project "${p.title}".`);
                    }}
                    aria-label={`Delete ${p.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Project Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border p-5"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          {editingId ? 'Edit Project' : 'Add New Project'}
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Project Name *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Smart Campus Assistant"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProjectItem['category'])}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            >
              {PROJECT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectItem['status'])}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            >
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Date / Year (Optional)
            </label>
            <input
              type="text"
              value={dateYear}
              onChange={(e) => setDateYear(e.target.value)}
              placeholder="e.g., 2025"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Your Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., AI & ML Project Builder"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Short Description *
          </label>
          <input
            type="text"
            required
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Concise one-sentence summary shown on the project showcase"
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Full Description
          </label>
          <textarea
            rows={3}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            placeholder="Detailed project overview shown inside the Case Study modal"
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        {/* Interactive Technologies Tag Builder */}
        <div className="space-y-2">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Technologies Used
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder="Add technology (e.g., Python, React, SQL) and press Add"
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={addTag}
              className="rounded-xl border px-4 text-xs font-semibold shrink-0 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              Add
            </button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => setTags((prev) => prev.filter((item) => item !== t))}
                    aria-label={`Remove ${t}`}
                    className="opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Key Features Builder */}
        <div className="space-y-2">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Key Features
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={featureDraft}
              onChange={(e) => setFeatureDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addFeature();
                }
              }}
              placeholder="Add a project feature and press Add"
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={addFeature}
              className="rounded-xl border px-4 text-xs font-semibold shrink-0 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              Add
            </button>
          </div>
          {features.length > 0 && (
            <div className="space-y-1.5 pt-1">
              {features.map((f, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <input
                    type="text"
                    value={f}
                    onChange={(e) =>
                      setFeatures((prev) => prev.map((item, i) => (i === idx ? e.target.value : item)))
                    }
                    className="w-full bg-transparent outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setFeatures((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove feature"
                    className="text-red-600 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Image Uploads: Cover + Multiple Screenshots */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Cover Image
            </label>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) readFileAsDataUrl(file, setCoverImage);
              }}
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>{coverImage ? 'Replace Cover' : 'Upload Cover Image'}</span>
              </button>
              {coverImage && (
                <button
                  type="button"
                  onClick={() => setCoverImage('')}
                  className="text-xs text-red-600 underline cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
            {coverImage && (
              <img src={coverImage} alt="Project cover preview" className="h-24 w-40 rounded-xl object-cover border" style={{ borderColor: 'var(--border-subtle)' }} />
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Additional Screenshots (Multiple)
            </label>
            <input
              ref={shotsInputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                files.forEach((f) =>
                  readFileAsDataUrl(f, (url) => setScreenshots((prev) => [...prev, url])),
                );
              }}
            />
            <button
              type="button"
              onClick={() => shotsInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span>Upload Screenshots ({screenshots.length})</span>
            </button>
            {screenshots.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {screenshots.map((shot, idx) => (
                  <div key={idx} className="relative">
                    <img
                      src={shot}
                      alt={`Screenshot ${idx + 1}`}
                      className="h-14 w-20 rounded-lg object-cover border"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    />
                    <button
                      type="button"
                      onClick={() => setScreenshots((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label={`Delete screenshot ${idx + 1}`}
                      className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black text-white text-[10px] cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              GitHub Repository URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Live Demo URL
            </label>
            <input
              type="url"
              value={liveDemoUrl}
              onChange={(e) => setLiveDemoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Case Study Details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Problem Statement (Optional)
            </label>
            <textarea
              rows={2}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Solution Approach (Optional)
            </label>
            <textarea
              rows={2}
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Workflow Steps (One per line, optional)
            </label>
            <textarea
              rows={2}
              value={workflowText}
              onChange={(e) => setWorkflowText(e.target.value)}
              placeholder={'Data ingestion\nModel training\nWeb UI deployment'}
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Additional Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={inputStyle}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
          style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
        >
          <Plus className="h-4 w-4" />
          <span>{editingId ? 'Save Project Changes' : 'Add Project to Portfolio'}</span>
        </button>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. PROFILE & PHOTO MANAGER                                                 */
/* -------------------------------------------------------------------------- */

function ProfileManager({ onNotify }: { onNotify: (m: string) => void }) {
  const {
    profilePhoto,
    setProfilePhoto,
    resetProfilePhoto,
    brand,
    aboutContent,
    contactEmail,
    socials,
    updateProfileEdits,
  } = usePortfolioStore();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [heroIntro, setHeroIntro] = useState(brand.heroIntro);
  const [aboutHeadline, setAboutHeadline] = useState(aboutContent.headline);
  const [aboutParagraphsText, setAboutParagraphsText] = useState(aboutContent.paragraphs.join('\n\n'));
  const [email, setEmail] = useState(contactEmail);
  const [githubUrl, setGithubUrl] = useState(
    socials.find((s) => s.id === 'github')?.url || '',
  );
  const [linkedinUrl, setLinkedinUrl] = useState(
    socials.find((s) => s.id === 'linkedin')?.url || '',
  );
  const [instagramUrl, setInstagramUrl] = useState(
    socials.find((s) => s.id === 'instagram')?.url || '',
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const paragraphs = aboutParagraphsText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    updateProfileEdits({
      heroIntro: heroIntro.trim(),
      aboutHeadline: aboutHeadline.trim(),
      aboutParagraphs: paragraphs.length > 0 ? paragraphs : aboutContent.paragraphs,
      email: email.trim(),
      githubUrl: githubUrl.trim(),
      linkedinUrl: linkedinUrl.trim(),
      instagramUrl: instagramUrl.trim(),
    });
    onNotify('Updated profile copy, email, and social links.');
  };

  return (
    <div className="space-y-8">
      {/* Photo Upload Panel */}
      <div
        className="flex flex-wrap items-center gap-6 rounded-2xl border p-5"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <div
          className="h-28 w-24 overflow-hidden rounded-2xl border shrink-0"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}
        >
          <img
            src={profilePhoto}
            alt="Basavaraj B Gowda portrait"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="space-y-2.5">
          <div className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            About Section Portrait Photo
          </div>
          <p className="text-xs max-w-md" style={{ color: 'var(--text-secondary)' }}>
            Displayed prominently in the second section (About Me). Replace anytime for preview, or update{' '}
            <code className="font-mono-code">public/images/profile.jpg</code> permanently.
          </p>
          <div className="flex flex-wrap gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  readFileAsDataUrl(f, (url) => {
                    setProfilePhoto(url);
                    onNotify('Updated portrait photo in About section.');
                  });
                }
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span>Upload New Photo</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetProfilePhoto();
                onNotify('Restored default portrait (/images/profile.jpg).');
              }}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              Restore Default Photo
            </button>
          </div>
        </div>
      </div>

      {/* Text & Links Form */}
      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-2xl border p-5"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="space-y-1">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Hero Opening Intro Statement
          </label>
          <textarea
            rows={2}
            value={heroIntro}
            onChange={(e) => setHeroIntro(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            About Section Headline
          </label>
          <input
            type="text"
            value={aboutHeadline}
            onChange={(e) => setAboutHeadline(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            About Bio Paragraphs (Separate paragraphs with a blank line)
          </label>
          <textarea
            rows={5}
            value={aboutParagraphsText}
            onChange={(e) => setAboutParagraphsText(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
            style={inputStyle}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Contact Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              GitHub Profile URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              LinkedIn Profile URL
            </label>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/username"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Instagram ID or URL
            </label>
            <input
              type="text"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="@your_instagram_id or https://instagram.com/..."
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
              style={inputStyle}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
          style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
        >
          Save Profile &amp; Social Links
        </button>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SKILLS MANAGER                                                          */
/* -------------------------------------------------------------------------- */

function SkillsManager({ onNotify }: { onNotify: (m: string) => void }) {
  const { skills, addSkill, updateSkill, deleteSkill } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Programming');
  const [note, setNote] = useState('');

  const reset = () => {
    setEditingId(null);
    setName('');
    setCategory('Programming');
    setNote('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const item: SkillItem = {
      id: editingId || `skill-${Date.now()}`,
      name: name.trim(),
      category,
      note: note.trim() || undefined,
    };
    if (editingId) {
      updateSkill(item);
      onNotify(`Updated skill "${item.name}".`);
    } else {
      addSkill(item);
      onNotify(`Added skill "${item.name}".`);
    }
    reset();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-3 rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {s.category}
              </div>
              <div className="font-display text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                {s.name}
              </div>
              {s.note && (
                <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  {s.note}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(s.id);
                  setName(s.name);
                  setCategory(s.category);
                  setNote(s.note || '');
                }}
                aria-label={`Edit ${s.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteSkill(s.id);
                  if (editingId === s.id) reset();
                  onNotify(`Removed skill "${s.name}".`);
                }}
                aria-label={`Delete ${s.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-2xl border p-5 sm:grid-cols-3"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Skill name (e.g., TensorFlow)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as SkillCategory)}
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        >
          {SKILL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Brief capability note (no fake %)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <div className="sm:col-span-3 flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
          >
            <Plus className="h-4 w-4" />
            <span>{editingId ? 'Save Skill' : 'Add Skill'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-semibold underline cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. JOURNEY & EDUCATION MANAGER                                             */
/* -------------------------------------------------------------------------- */

function JourneyAndEduManager({ onNotify }: { onNotify: (m: string) => void }) {
  const {
    journey,
    addJourneyEntry,
    updateJourneyEntry,
    deleteJourneyEntry,
    education,
    addEducationEntry,
    updateEducationEntry,
    deleteEducationEntry,
  } = usePortfolioStore();

  const [jEditId, setJEditId] = useState<string | null>(null);
  const [jStage, setJStage] = useState('');
  const [jTitle, setJTitle] = useState('');
  const [jOrg, setJOrg] = useState('');
  const [jTimeframe, setJTimeframe] = useState('');
  const [jSummary, setJSummary] = useState('');
  const [jType, setJType] = useState<JourneyEntry['type']>('milestone');

  const [eEditId, setEEditId] = useState<string | null>(null);
  const [eInst, setEInst] = useState('');
  const [eCourse, setECourse] = useState('');
  const [eSpec, setESpec] = useState('');
  const [eYear, setEYear] = useState('');
  const [eDesc, setEDesc] = useState('');
  const [eHighlights, setEHighlights] = useState('');

  const submitJourney = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jTitle.trim()) return;
    const item: JourneyEntry = {
      id: jEditId || `journey-${Date.now()}`,
      stage: jStage.trim() || `0${journey.length + 1}`,
      title: jTitle.trim(),
      organization: jOrg.trim() || 'Self-Directed',
      timeframe: jTimeframe.trim() || 'Ongoing',
      summary: jSummary.trim(),
      type: jType,
    };
    if (jEditId) {
      updateJourneyEntry(item);
      onNotify(`Updated milestone "${item.title}".`);
    } else {
      addJourneyEntry(item);
      onNotify(`Added milestone "${item.title}".`);
    }
    setJEditId(null);
    setJStage('');
    setJTitle('');
    setJOrg('');
    setJTimeframe('');
    setJSummary('');
  };

  const submitEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eInst.trim() || !eCourse.trim()) return;
    const item: EducationEntry = {
      id: eEditId || `edu-${Date.now()}`,
      institution: eInst.trim(),
      course: eCourse.trim(),
      specialization: eSpec.trim(),
      year: eYear.trim(),
      description: eDesc.trim(),
      highlights: eHighlights
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
    };
    if (eEditId) {
      updateEducationEntry(item);
      onNotify(`Updated education "${item.institution}".`);
    } else {
      addEducationEntry(item);
      onNotify(`Added education "${item.institution}".`);
    }
    setEEditId(null);
    setEInst('');
    setECourse('');
    setESpec('');
    setEYear('');
    setEDesc('');
    setEHighlights('');
  };

  return (
    <div className="space-y-10">
      {/* Education Block */}
      <div className="space-y-4">
        <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          Education Entries ({education.length})
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {education.map((ed) => (
            <div
              key={ed.id}
              className="flex items-start justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {ed.institution}
                </div>
                <div className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {ed.course}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {ed.year}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEEditId(ed.id);
                    setEInst(ed.institution);
                    setECourse(ed.course);
                    setESpec(ed.specialization);
                    setEYear(ed.year);
                    setEDesc(ed.description);
                    setEHighlights(ed.highlights.join('\n'));
                  }}
                  aria-label={`Edit ${ed.institution}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteEducationEntry(ed.id);
                    onNotify(`Removed education entry "${ed.institution}".`);
                  }}
                  aria-label={`Delete ${ed.institution}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={submitEducation}
          className="grid grid-cols-1 gap-3 rounded-2xl border p-4 sm:grid-cols-2"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <input
            type="text"
            required
            value={eInst}
            onChange={(e) => setEInst(e.target.value)}
            placeholder="Institution (e.g., REVA University)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            required
            value={eCourse}
            onChange={(e) => setECourse(e.target.value)}
            placeholder="Course (e.g., B.Tech CSE)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            value={eSpec}
            onChange={(e) => setESpec(e.target.value)}
            placeholder="Specialization (e.g., AI & ML)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            value={eYear}
            onChange={(e) => setEYear(e.target.value)}
            placeholder="Year / Duration (e.g., 2024 – 2027)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <textarea
            rows={2}
            value={eDesc}
            onChange={(e) => setEDesc(e.target.value)}
            placeholder="Description"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <textarea
            rows={2}
            value={eHighlights}
            onChange={(e) => setEHighlights(e.target.value)}
            placeholder="Highlights (one per line)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <div className="sm:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
            >
              {eEditId ? 'Save Education' : 'Add Education'}
            </button>
            {eEditId && (
              <button
                type="button"
                onClick={() => setEEditId(null)}
                className="text-xs underline cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Journey Milestones Block */}
      <div className="space-y-4 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
        <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-primary)' }}>
          Learning Journey Milestones ({journey.length})
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {journey.map((j) => (
            <div
              key={j.id}
              className="flex items-start justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-mono-code font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {j.stage} · {j.timeframe}
                </div>
                <div className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                  {j.title}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {j.organization}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setJEditId(j.id);
                    setJStage(j.stage);
                    setJTitle(j.title);
                    setJOrg(j.organization);
                    setJTimeframe(j.timeframe);
                    setJSummary(j.summary);
                    setJType(j.type);
                  }}
                  aria-label={`Edit ${j.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteJourneyEntry(j.id);
                    onNotify(`Removed journey milestone "${j.title}".`);
                  }}
                  aria-label={`Delete ${j.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={submitJourney}
          className="grid grid-cols-1 gap-3 rounded-2xl border p-4 sm:grid-cols-3"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <input
            type="text"
            value={jStage}
            onChange={(e) => setJStage(e.target.value)}
            placeholder="Stage (e.g., 04)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            required
            value={jTitle}
            onChange={(e) => setJTitle(e.target.value)}
            placeholder="Milestone title"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            value={jOrg}
            onChange={(e) => setJOrg(e.target.value)}
            placeholder="Organization"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <input
            type="text"
            value={jTimeframe}
            onChange={(e) => setJTimeframe(e.target.value)}
            placeholder="Timeframe (e.g., 2025)"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <select
            value={jType}
            onChange={(e) => setJType(e.target.value as JourneyEntry['type'])}
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          >
            <option value="milestone">Milestone</option>
            <option value="education">Education</option>
            <option value="project">Project</option>
          </select>
          <input
            type="text"
            value={jSummary}
            onChange={(e) => setJSummary(e.target.value)}
            placeholder="Summary"
            className="rounded-xl border px-3.5 py-2 text-sm"
            style={inputStyle}
          />
          <div className="sm:col-span-3 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
            >
              {jEditId ? 'Save Milestone' : 'Add Milestone'}
            </button>
            {jEditId && (
              <button
                type="button"
                onClick={() => setJEditId(null)}
                className="text-xs underline cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. ACHIEVEMENTS MANAGER                                                    */
/* -------------------------------------------------------------------------- */

function AchievementsManager({ onNotify }: { onNotify: (m: string) => void }) {
  const { achievements, addAchievement, updateAchievement, deleteAchievement } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AchievementCategory>('Sports');
  const [level, setLevel] = useState('');
  const [placement, setPlacement] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [description, setDescription] = useState('');

  const reset = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Sports');
    setLevel('');
    setPlacement('');
    setDiscipline('');
    setDescription('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item: AchievementItem = {
      id: editingId || `ach-${Date.now()}`,
      title: title.trim(),
      category,
      level: level.trim() || 'Institutional',
      placement: placement.trim() || 'Participant',
      discipline: discipline.trim() || category,
      description: description.trim(),
    };
    if (editingId) {
      updateAchievement(item);
      onNotify(`Updated achievement "${item.title}".`);
    } else {
      addAchievement(item);
      onNotify(`Added achievement "${item.title}".`);
    }
    reset();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="flex items-start justify-between gap-3 rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {a.category} · {a.level} · {a.placement}
              </div>
              <div className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {a.title}
              </div>
              <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                {a.description}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(a.id);
                  setTitle(a.title);
                  setCategory(a.category);
                  setLevel(a.level);
                  setPlacement(a.placement);
                  setDiscipline(a.discipline);
                  setDescription(a.description);
                }}
                aria-label={`Edit ${a.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteAchievement(a.id);
                  if (editingId === a.id) reset();
                  onNotify(`Deleted achievement "${a.title}".`);
                }}
                aria-label={`Delete ${a.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-2"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Achievement title (e.g., Badminton)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as AchievementCategory)}
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        >
          {ACHIEVEMENT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          placeholder="Level (e.g., District Level)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={placement}
          onChange={(e) => setPlacement(e.target.value)}
          placeholder="Placement (e.g., 1st Place)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={discipline}
          onChange={(e) => setDiscipline(e.target.value)}
          placeholder="Discipline / Context"
          className="sm:col-span-2 rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Achievement description"
          className="sm:col-span-2 rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <div className="sm:col-span-2 flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
          >
            <Plus className="h-4 w-4" />
            <span>{editingId ? 'Save Achievement' : 'Add Achievement'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="text-xs underline cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. CERTIFICATES MANAGER                                                    */
/* -------------------------------------------------------------------------- */

function CertificatesManager({ onNotify }: { onNotify: (m: string) => void }) {
  const { certificates, addCertificate, updateCertificate, removeCertificate } = usePortfolioStore();
  const imgInputRef = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const reset = () => {
    setEditingId(null);
    setTitle('');
    setOrganization('');
    setDate('');
    setCredentialUrl('');
    setDescription('');
    setImageUrl('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;
    const item: CertificateItem = {
      id: editingId || `cert-${Date.now()}`,
      title: title.trim(),
      organization: organization.trim(),
      date: date.trim(),
      credentialUrl: credentialUrl.trim() || undefined,
      description: description.trim(),
      imageUrl: imageUrl || undefined,
    };
    if (editingId) {
      updateCertificate(item);
      onNotify(`Updated certificate "${item.title}".`);
    } else {
      addCertificate(item);
      onNotify(`Added certificate "${item.title}".`);
    }
    reset();
  };

  return (
    <div className="space-y-6">
      {certificates.length === 0 ? (
        <div
          className="rounded-2xl border border-dashed p-5 text-xs"
          style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
        >
          No certificates added yet (zero fictional certificates). Upload your verified credentials below.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {certificates.map((c) => (
            <div
              key={c.id}
              className="flex items-start justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="min-w-0 space-y-1">
                <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {c.organization} {c.date ? `· ${c.date}` : ''}
                </div>
                <div className="font-display text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                  {c.title}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(c.id);
                    setTitle(c.title);
                    setOrganization(c.organization);
                    setDate(c.date);
                    setCredentialUrl(c.credentialUrl || '');
                    setDescription(c.description);
                    setImageUrl(c.imageUrl || '');
                  }}
                  aria-label={`Edit ${c.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    removeCertificate(c.id);
                    if (editingId === c.id) reset();
                    onNotify(`Removed certificate "${c.title}".`);
                  }}
                  aria-label={`Delete ${c.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-2"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Certificate Title *"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          required
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Issuing Organization *"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Issue Date (e.g., March 2025)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="url"
          value={credentialUrl}
          onChange={(e) => setCredentialUrl(e.target.value)}
          placeholder="Credential Verification URL (Optional)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of what you learned"
          className="sm:col-span-2 rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <input
            ref={imgInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) readFileAsDataUrl(f, setImageUrl);
            }}
          />
          <button
            type="button"
            onClick={() => imgInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            <span>{imageUrl ? 'Replace Certificate Image' : 'Upload Certificate Image'}</span>
          </button>
          <button
            type="submit"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
          >
            <Plus className="h-4 w-4" />
            <span>{editingId ? 'Save Certificate' : 'Add Certificate'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="text-xs underline cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. LEARNING TOPICS MANAGER                                                 */
/* -------------------------------------------------------------------------- */

function LearningManager({ onNotify }: { onNotify: (m: string) => void }) {
  const {
    learningTopics,
    addLearningTopic,
    updateLearningTopic,
    deleteLearningTopic,
  } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [topic, setTopic] = useState('');
  const [focusArea, setFocusArea] = useState('');
  const [status, setStatus] = useState('Exploring');
  const [nextStep, setNextStep] = useState('');

  const reset = () => {
    setEditingId(null);
    setTopic('');
    setFocusArea('');
    setStatus('Exploring');
    setNextStep('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const item: LearningItem = {
      id: editingId || `learn-${Date.now()}`,
      topic: topic.trim(),
      focusArea: focusArea.trim() || 'Self-directed study',
      status: status.trim() || 'Exploring',
      nextStep: nextStep.trim() || 'Build a practical prototype',
    };
    if (editingId) {
      updateLearningTopic(item);
      onNotify(`Updated learning topic "${item.topic}".`);
    } else {
      addLearningTopic(item);
      onNotify(`Added learning topic "${item.topic}".`);
    }
    reset();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {learningTopics.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {item.focusArea} · {item.status}
              </div>
              <div className="font-display text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {item.topic}
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Next: {item.nextStep}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(item.id);
                  setTopic(item.topic);
                  setFocusArea(item.focusArea);
                  setStatus(item.status);
                  setNextStep(item.nextStep);
                }}
                aria-label={`Edit ${item.topic}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteLearningTopic(item.id);
                  if (editingId === item.id) reset();
                  onNotify(`Removed learning topic "${item.topic}".`);
                }}
                aria-label={`Delete ${item.topic}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: '#dc2626' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 rounded-2xl border p-5 sm:grid-cols-2"
        style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
      >
        <input
          type="text"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topic (e.g., Deep Learning Foundations)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={focusArea}
          onChange={(e) => setFocusArea(e.target.value)}
          placeholder="Focus Area (e.g., AI / ML · Python)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status (e.g., Exploring)"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <input
          type="text"
          value={nextStep}
          onChange={(e) => setNextStep(e.target.value)}
          placeholder="Next step"
          className="rounded-xl border px-3.5 py-2.5 text-sm"
          style={inputStyle}
        />
        <div className="sm:col-span-2 flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-contrast-text)' }}
          >
            <Plus className="h-4 w-4" />
            <span>{editingId ? 'Save Topic' : 'Add Topic'}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="text-xs underline cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
