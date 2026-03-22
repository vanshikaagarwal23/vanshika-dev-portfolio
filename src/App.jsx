import { useState, useEffect } from 'react';
import HeroSection from './components/portfolio/HeroSection';
import AboutSection from './components/portfolio/AboutSection';
import SkillsSection from './components/portfolio/SkillsSection';
import ProjectsSection from './components/portfolio/ProjectsSection';
import ExperienceSection from './components/portfolio/ExperienceSection';
import CertificationsSection from './components/portfolio/CertificationsSection';
import ContactSection from './components/portfolio/ContactSection';
import Footer from './components/portfolio/Footer';
import Sidebar from './components/portfolio/Sidebar';
import MobileNav from './components/portfolio/MobileNav';

const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let closestSection = { id: 'Home', top: Infinity };

      NAV_LINKS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = Math.abs(el.getBoundingClientRect().top);
          if (top < closestSection.top) {
            closestSection = { id, top };
          }
        }
      });

      setActiveSection(closestSection.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Run once initially
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar 
        navLinks={NAV_LINKS} 
        activeSection={activeSection} 
        onNavigate={scrollTo} 
      />

      <MobileNav 
        menuOpen={menuOpen} 
        setMenuOpen={setMenuOpen}
        navLinks={NAV_LINKS}
        onNavigate={scrollTo}
      />

      <main className="lg:ml-56 pt-14 lg:pt-0">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </div>
  );
}