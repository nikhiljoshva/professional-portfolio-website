import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleHeroDownloadResume = () => {
    const el = document.getElementById('resume');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F4F4F8]">
        <LoadingScreen onComplete={() => setIntroDone(true)} />
        <CustomCursor />
        <ScrollProgress />
        <AmbientBackground />
        <Navbar />

        <main>
          <HeroSection ready={introDone} onDownloadResume={handleHeroDownloadResume} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ResumeSection
            modalOpen={resumeModalOpen}
            onOpenModal={() => setResumeModalOpen(true)}
            onCloseModal={() => setResumeModalOpen(false)}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
