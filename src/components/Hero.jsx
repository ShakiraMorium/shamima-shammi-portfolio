import React from 'react';
import { ArrowUpRight, MapPin, Play } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/personalInfo';
import { publicAsset } from '../utils/publicAsset';

export default function Hero({ onOpenPortfolioTour }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-copy">
          <span className="hero-kicker"><span /> Full-Stack Web Developer</span>
          <h1>{personalInfo.name}</h1>
          <p className="hero-role">{personalInfo.role}<span aria-hidden="true"> · </span><span className="hero-location"><MapPin size={15} /> Bangladesh</span></p>
          <p className="hero-intro">{personalInfo.supportingText}</p>

          <div className="hero-actions">
            <button className="button-primary hero-tour-button" type="button" onClick={onOpenPortfolioTour}>
              <Play size={15} fill="currentColor" /> Explore Portfolio
            </button>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="social-icon" /> GitHub <ArrowUpRight size={13} />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon className="social-icon" /> LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-art-frame">
            <img
              src={publicAsset("assets/github-avatar-professional.jpg")}
              alt="Portrait of Shamima Akter Shammi"
              width="555"
              height="555"
              fetchPriority="high"
            />
          </div>
          <div className="hero-tech hero-tech-top"><span>01</span> Frontend</div>
          <div className="hero-tech hero-tech-bottom"><span>02</span> APIs &amp; data</div>
          <p className="hero-art-caption">Curious by nature. Building with purpose.</p>
        </div>
      </div>
      <a className="hero-scroll-cue" href="#about"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
    </section>
  );
}
