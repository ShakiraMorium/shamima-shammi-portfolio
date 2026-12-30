import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/personalInfo';

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Blog', '#blog'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['My Edge', '#unique'],
  ['FAQ', '#faq'],
  ['Contact', '#contact']
];

export default function Footer({ onOpenResume }) {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div>
            <a className="brand-mark footer-brand" href="#hero">{personalInfo.brand}<span className="brand-dot">.</span></a>
            <p>Full-Stack Web Developer<br />Bangladesh</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-connect">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="w-4 h-4" /> GitHub <ArrowUpRight size={13} /></a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="w-4 h-4" /> LinkedIn <ArrowUpRight size={13} /></a>
            <button type="button" onClick={onOpenResume}>View resume <ArrowUpRight size={13} /></button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {personalInfo.name}</span>
          <a href="#hero">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}
