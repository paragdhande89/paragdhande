import { useEffect, useState } from 'react';
import ContactSection from './components/ContactSection';
import EducationAndProfile from './components/EducationAndProfile';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import NetworkBackground from './components/NetworkBackground';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';

const SECTION_IDS = ['overview', 'skills', 'experience', 'education', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0E17] text-[#F1F5F9]">
      <NetworkBackground />

      <div className="relative z-10">
        <Navbar activeSection={activeSection} />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <SkillsSection />
          <ExperienceSection />
          <EducationAndProfile />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
