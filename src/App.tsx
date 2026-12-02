import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioStoreProvider } from './context/PortfolioStoreContext';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkyDriftSection } from './sections/SkyDriftSection';
import { JourneySection } from './sections/JourneySection';
import { EducationSection } from './sections/EducationSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CertificatesSection } from './sections/CertificatesSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { GrowthSection } from './sections/GrowthSection';
import { ResumeTerminalSection } from './sections/ResumeTerminalSection';
import { ContactSection } from './sections/ContactSection';
import { ClosingIllustrationSection } from './sections/ClosingIllustrationSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { EditGuideModal } from './components/EditGuideModal';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { SectionRibbon } from './components/SectionRibbon';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [editGuideOpen, setEditGuideOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <CustomCursor />

      {/* Hairline scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left pointer-events-none"
        style={{
          scaleX,
          backgroundColor: 'var(--accent-primary)',
        }}
      />

      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenCommandPalette={() => setCommandOpen(true)} />
        <SectionRibbon />
        <AboutSection />
        <SkyDriftSection />
        <JourneySection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <AchievementsSection />
        <GrowthSection />
        <ResumeTerminalSection />
        <ContactSection />
        <ClosingIllustrationSection />
      </main>

      <Footer
        onOpenCommandPalette={() => setCommandOpen(true)}
        onOpenEditGuide={() => setEditGuideOpen(true)}
        onOpenStudio={() => setStudioOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenEditGuide={() => setEditGuideOpen(true)}
        onOpenStudio={() => setStudioOpen(true)}
      />

      <OwnerStudioModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
      />

      <EditGuideModal
        open={editGuideOpen}
        onClose={() => setEditGuideOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioStoreProvider>
          <PortfolioShell />
        </PortfolioStoreProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
