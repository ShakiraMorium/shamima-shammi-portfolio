import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { publicAsset } from '../utils/publicAsset';

const navLinks = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Blog', id: 'blog' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-container">
        <a className="brand-mark" href="#hero" onClick={closeMenu} aria-label={`${personalInfo.brand} — home`}>
          <span>{personalInfo.brand}</span>
          <span className="brand-dot">.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'is-active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </nav>

        <a className="nav-resume-button" href={publicAsset('Shamima_Shammi_Resume.pdf')} download="Shamima_Akter_Shammi_Resume.pdf">
          <Download size={15} /> <span>Resume / CV</span>
        </a>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className={activeSection === id ? 'is-active' : ''}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
          <a className="button-primary" href={publicAsset('Shamima_Shammi_Resume.pdf')} download="Shamima_Akter_Shammi_Resume.pdf" onClick={closeMenu}>
            <Download size={15} /> Resume / CV
          </a>
        </nav>
      )}
    </header>
  );
}
