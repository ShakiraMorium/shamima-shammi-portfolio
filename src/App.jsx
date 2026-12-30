import React, { useEffect, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Blog from './components/Blog';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Journey from './components/Journey';
import Process from './components/Process';
import DigitalGrowth from './components/DigitalGrowth';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';
import Unique from './components/Unique';
import PortfolioWalkthrough from './components/PortfolioWalkthrough';
import FAQ from './components/FAQ';

export default function App() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [selectedPreviewProject, setSelectedPreviewProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [portfolioTourOpen, setPortfolioTourOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  useEffect(() => {
    const root = document.querySelector('.portfolio-app');
    const targets = document.querySelectorAll('[data-scroll-reveal]');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!root || motionPreference.matches || !('IntersectionObserver' in window)) return undefined;

    root.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      root.classList.remove('motion-ready');
    };
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast({ message: '', type: 'info' });
  };

  return (
    <div className="portfolio-app">
      <AmbientBackground />
      {/* Navigation Header */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Main Content Landmark */}
      <main id="main-content" className="flex-1">
        {/* 1. Hero Section with 3D Tech Orbit around Center Portrait */}
        <Hero
          onOpenResume={() => setResumeModalOpen(true)}
          onOpenPortfolioTour={() => setPortfolioTourOpen(true)}
        />

        {/* 2. About Me Section (with BBA in Accounting) */}
        <About />

        {/* 3. Technical Skills Section (no arbitrary percentages) */}
        <Skills />

        {/* 4. Featured Projects Section with Front Page UI Previews */}
        <Projects 
          onOpenCaseStudy={(project) => setSelectedCaseStudy(project)} 
          onPreviewFrontPage={(project) => setSelectedPreviewProject(project)}
        />

        {/* Personal and trust-building sections */}
        <Blog />
        <Unique />

        {/* 5. Verified Certifications & Academic Credentials */}
        <Certificates />

        {/* 6. Development Journey & What I Bring to a Team */}
        <Journey />

        {/* 6. Development Process (6 stages) */}
        <Process />

        {/* 7. Digital Growth & Marketing (distinct section) */}
        <DigitalGrowth />

        {/* Frequently asked questions */}
        <FAQ />

        {/* 8. Contact Section */}
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setResumeModalOpen(true)} />

      {/* Project details modal */}
      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}

      {/* Full-Bleed Front Page UI Preview Modal */}
      {selectedPreviewProject && (
        <ProjectPreviewModal
          project={selectedPreviewProject}
          onClose={() => setSelectedPreviewProject(null)}
        />
      )}

      {/* ATS Resume Modal */}
      {resumeModalOpen && (
        <ResumeModal
          onClose={() => setResumeModalOpen(false)}
          onShowToast={showToast}
        />
      )}

      {portfolioTourOpen && (
        <PortfolioWalkthrough onClose={() => setPortfolioTourOpen(false)} />
      )}

      {/* Toast Feedback */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
      />

    </div>
  );
}
