import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AchievementItem,
  BeyondCodingItem,
  CertificateItem,
  EducationEntry,
  EventItem,
  JourneyEntry,
  LearningItem,
  ProjectItem,
  SkillItem,
  SocialLink,
  portfolioData,
} from '../data/portfolioData';

const STORE_KEY = 'basavaraj_portfolio_studio_v3';

export interface ProfileEdits {
  heroIntro?: string;
  aboutHeadline?: string;
  aboutParagraphs?: string[];
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
}

interface PortfolioOverrides {
  profilePhotoDataUrl?: string;
  resumePdfDataUrl?: string;
  resumePdfName?: string;
  profileEdits?: ProfileEdits;
  projects?: ProjectItem[];
  certificates?: CertificateItem[];
  events?: EventItem[];
  skills?: SkillItem[];
  learningTopics?: LearningItem[];
  journey?: JourneyEntry[];
  achievements?: AchievementItem[];
  education?: EducationEntry[];
  beyondCoding?: BeyondCodingItem[];
}

interface PortfolioStoreContextValue {
  profilePhoto: string;
  setProfilePhoto: (dataUrl: string) => void;
  resetProfilePhoto: () => void;

  brand: typeof portfolioData.brand;
  aboutContent: {
    headline: string;
    paragraphs: string[];
    focusAreas: typeof portfolioData.about.focusAreas;
  };
  socials: SocialLink[];
  contactEmail: string;
  updateProfileEdits: (edits: ProfileEdits) => void;

  resumePdfUrl: string;
  resumeFileName: string;
  setLocalResumePdf: (dataUrl: string, fileName: string) => void;
  clearLocalResumePdf: () => void;

  projects: ProjectItem[];
  addProject: (project: ProjectItem) => void;
  updateProject: (project: ProjectItem) => void;
  deleteProject: (id: string) => void;

  skills: SkillItem[];
  addSkill: (skill: SkillItem) => void;
  updateSkill: (skill: SkillItem) => void;
  deleteSkill: (id: string) => void;

  journey: JourneyEntry[];
  addJourneyEntry: (entry: JourneyEntry) => void;
  updateJourneyEntry: (entry: JourneyEntry) => void;
  deleteJourneyEntry: (id: string) => void;

  education: EducationEntry[];
  addEducationEntry: (edu: EducationEntry) => void;
  updateEducationEntry: (edu: EducationEntry) => void;
  deleteEducationEntry: (id: string) => void;

  achievements: AchievementItem[];
  addAchievement: (item: AchievementItem) => void;
  updateAchievement: (item: AchievementItem) => void;
  deleteAchievement: (id: string) => void;

  certificates: CertificateItem[];
  addCertificate: (cert: CertificateItem) => void;
  updateCertificate: (cert: CertificateItem) => void;
  removeCertificate: (id: string) => void;

  events: EventItem[];
  addEvent: (event: EventItem) => void;
  removeEvent: (id: string) => void;

  learningTopics: LearningItem[];
  addLearningTopic: (item: LearningItem) => void;
  updateLearningTopic: (item: LearningItem) => void;
  deleteLearningTopic: (id: string) => void;

  beyondCoding: BeyondCodingItem[];
  hasLocalCustomizations: boolean;
  resetAllCustomizations: () => void;
}

const PortfolioStoreContext = createContext<PortfolioStoreContextValue | null>(null);

function loadOverrides(): PortfolioOverrides {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PortfolioOverrides;
  } catch {
    return {};
  }
}

export function PortfolioStoreProvider({ children }: { children: React.ReactNode }) {
  const [overrides, setOverrides] = useState<PortfolioOverrides>(loadOverrides);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors on large base64 images
    }
  }, [overrides]);

  const edits = overrides.profileEdits ?? {};
  const contactEmail = edits.email?.trim() || portfolioData.contact.email;

  const brand = {
    ...portfolioData.brand,
    heroIntro: edits.heroIntro ?? portfolioData.brand.heroIntro,
  };

  const aboutContent = {
    headline: edits.aboutHeadline ?? portfolioData.about.headline,
    paragraphs: edits.aboutParagraphs ?? portfolioData.about.paragraphs,
    focusAreas: portfolioData.about.focusAreas,
  };

  const socials: SocialLink[] = portfolioData.socials.map((s) => {
    if (s.id === 'github' && edits.githubUrl !== undefined) {
      return { ...s, url: edits.githubUrl };
    }
    if (s.id === 'linkedin' && edits.linkedinUrl !== undefined) {
      return { ...s, url: edits.linkedinUrl };
    }
    if (s.id === 'instagram' && edits.instagramUrl !== undefined) {
      const raw = edits.instagramUrl.trim();
      if (!raw) {
        return { ...s, url: '', handle: s.handle };
      }
      const cleanHandle = raw.replace(/^@/, '');
      const normalizedUrl = /^https?:\/\//i.test(raw)
        ? raw
        : `https://instagram.com/${cleanHandle}`;
      const displayHandle = /^https?:\/\//i.test(raw)
        ? `@${raw.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, '')}`
        : `@${cleanHandle}`;
      return { ...s, url: normalizedUrl, handle: displayHandle };
    }
    if (s.id === 'email') {
      return { ...s, url: `mailto:${contactEmail}`, handle: contactEmail };
    }
    return s;
  });

  const projects = overrides.projects ?? portfolioData.projects;
  const certificates = overrides.certificates ?? portfolioData.certificates;
  const events = overrides.events ?? portfolioData.events;
  const skills = overrides.skills ?? portfolioData.technicalSkills;
  const learningTopics = overrides.learningTopics ?? portfolioData.currentlyLearning;
  const journey = overrides.journey ?? portfolioData.journey;
  const education = overrides.education ?? portfolioData.education;
  const achievements = overrides.achievements ?? portfolioData.achievements;
  const beyondCoding = overrides.beyondCoding ?? portfolioData.beyondCoding;

  const profilePhoto = overrides.profilePhotoDataUrl || portfolioData.about.defaultImage;
  const resumePdfUrl = overrides.resumePdfDataUrl || portfolioData.resume.pdfUrl;
  const resumeFileName = overrides.resumePdfName || portfolioData.resume.fileName;

  const hasLocalCustomizations = Object.keys(overrides).length > 0;

  return (
    <PortfolioStoreContext.Provider
      value={{
        profilePhoto,
        setProfilePhoto: (dataUrl) =>
          setOverrides((prev) => ({ ...prev, profilePhotoDataUrl: dataUrl })),
        resetProfilePhoto: () =>
          setOverrides((prev) => {
            const next = { ...prev };
            delete next.profilePhotoDataUrl;
            return next;
          }),

        brand,
        aboutContent,
        socials,
        contactEmail,
        updateProfileEdits: (nextEdits) =>
          setOverrides((prev) => ({
            ...prev,
            profileEdits: { ...(prev.profileEdits ?? {}), ...nextEdits },
          })),

        resumePdfUrl,
        resumeFileName,
        setLocalResumePdf: (dataUrl, fileName) =>
          setOverrides((prev) => ({ ...prev, resumePdfDataUrl: dataUrl, resumePdfName: fileName })),
        clearLocalResumePdf: () =>
          setOverrides((prev) => {
            const next = { ...prev };
            delete next.resumePdfDataUrl;
            delete next.resumePdfName;
            return next;
          }),

        projects,
        addProject: (project) =>
          setOverrides((prev) => ({
            ...prev,
            projects: [...(prev.projects ?? portfolioData.projects), project],
          })),
        updateProject: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            projects: (prev.projects ?? portfolioData.projects).map((p) =>
              p.id === updated.id ? updated : p,
            ),
          })),
        deleteProject: (id) =>
          setOverrides((prev) => ({
            ...prev,
            projects: (prev.projects ?? portfolioData.projects).filter((p) => p.id !== id),
          })),

        skills,
        addSkill: (skill) =>
          setOverrides((prev) => ({
            ...prev,
            skills: [...(prev.skills ?? portfolioData.technicalSkills), skill],
          })),
        updateSkill: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            skills: (prev.skills ?? portfolioData.technicalSkills).map((s) =>
              s.id === updated.id ? updated : s,
            ),
          })),
        deleteSkill: (id) =>
          setOverrides((prev) => ({
            ...prev,
            skills: (prev.skills ?? portfolioData.technicalSkills).filter((s) => s.id !== id),
          })),

        journey,
        addJourneyEntry: (entry) =>
          setOverrides((prev) => ({
            ...prev,
            journey: [...(prev.journey ?? portfolioData.journey), entry],
          })),
        updateJourneyEntry: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            journey: (prev.journey ?? portfolioData.journey).map((j) =>
              j.id === updated.id ? updated : j,
            ),
          })),
        deleteJourneyEntry: (id) =>
          setOverrides((prev) => ({
            ...prev,
            journey: (prev.journey ?? portfolioData.journey).filter((j) => j.id !== id),
          })),

        education,
        addEducationEntry: (edu) =>
          setOverrides((prev) => ({
            ...prev,
            education: [...(prev.education ?? portfolioData.education), edu],
          })),
        updateEducationEntry: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            education: (prev.education ?? portfolioData.education).map((e) =>
              e.id === updated.id ? updated : e,
            ),
          })),
        deleteEducationEntry: (id) =>
          setOverrides((prev) => ({
            ...prev,
            education: (prev.education ?? portfolioData.education).filter((e) => e.id !== id),
          })),

        achievements,
        addAchievement: (item) =>
          setOverrides((prev) => ({
            ...prev,
            achievements: [...(prev.achievements ?? portfolioData.achievements), item],
          })),
        updateAchievement: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            achievements: (prev.achievements ?? portfolioData.achievements).map((a) =>
              a.id === updated.id ? updated : a,
            ),
          })),
        deleteAchievement: (id) =>
          setOverrides((prev) => ({
            ...prev,
            achievements: (prev.achievements ?? portfolioData.achievements).filter((a) => a.id !== id),
          })),

        certificates,
        addCertificate: (cert) =>
          setOverrides((prev) => ({
            ...prev,
            certificates: [...(prev.certificates ?? portfolioData.certificates), cert],
          })),
        updateCertificate: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            certificates: (prev.certificates ?? portfolioData.certificates).map((c) =>
              c.id === updated.id ? updated : c,
            ),
          })),
        removeCertificate: (id) =>
          setOverrides((prev) => ({
            ...prev,
            certificates: (prev.certificates ?? portfolioData.certificates).filter((c) => c.id !== id),
          })),

        events,
        addEvent: (event) =>
          setOverrides((prev) => ({
            ...prev,
            events: [...(prev.events ?? portfolioData.events), event],
          })),
        removeEvent: (id) =>
          setOverrides((prev) => ({
            ...prev,
            events: (prev.events ?? portfolioData.events).filter((e) => e.id !== id),
          })),

        learningTopics,
        addLearningTopic: (item) =>
          setOverrides((prev) => ({
            ...prev,
            learningTopics: [...(prev.learningTopics ?? portfolioData.currentlyLearning), item],
          })),
        updateLearningTopic: (updated) =>
          setOverrides((prev) => ({
            ...prev,
            learningTopics: (prev.learningTopics ?? portfolioData.currentlyLearning).map((l) =>
              l.id === updated.id ? updated : l,
            ),
          })),
        deleteLearningTopic: (id) =>
          setOverrides((prev) => ({
            ...prev,
            learningTopics: (prev.learningTopics ?? portfolioData.currentlyLearning).filter(
              (l) => l.id !== id,
            ),
          })),

        beyondCoding,
        hasLocalCustomizations,
        resetAllCustomizations: () => setOverrides({}),
      }}
    >
      {children}
    </PortfolioStoreContext.Provider>
  );
}

export function usePortfolioStore(): PortfolioStoreContextValue {
  const ctx = useContext(PortfolioStoreContext);
  if (!ctx) {
    throw new Error('usePortfolioStore must be used within PortfolioStoreProvider');
  }
  return ctx;
}
