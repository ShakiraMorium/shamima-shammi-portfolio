import React, { useEffect, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Mail, Play, RotateCcw, UserRound, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { publicAsset } from '../utils/publicAsset';

const introSlides = [
  {
    eyebrow: "01 · Introduction",
    title: personalInfo.name,
    text: personalInfo.role,
    icon: UserRound,
    image: publicAsset("assets/github-avatar.jpg"),
    imageAlt: `Portrait of ${personalInfo.name}`,
    detail: personalInfo.headline
  },
  {
    eyebrow: "02 · About",
    title: "Business foundations, developer curiosity",
    text: "I began in Accounting, where accuracy and structured information matter.",
    icon: UserRound,
    image: publicAsset("assets/profile.png"),
    imageAlt: `Profile photo of ${personalInfo.name}`,
    detail: "CSE coursework and full-stack training turned that mindset toward building useful software."
  },
  {
    eyebrow: "03 · Skills",
    title: "Frontend, backend, databases",
    text: skillCategories.map(({ title }) => title).join(" · "),
    icon: Play,
    detail: skillCategories.map(({ skills }) => skills.join(", ")).join(" · "),
    technologies: ["React", "JavaScript", "Django", "Node.js", "PostgreSQL", "MongoDB", "Git"]
  },
];

const projectSlides = projects.map((project, index) => ({
  eyebrow: `${String(index + 4).padStart(2, "0")} · ${project.category} project · ${project.status}`,
  title: project.title,
  text: project.overview,
  detail: project.contribution,
  technologies: project.technologies,
  image: project.image,
  imageAlt: project.imageAlt || `${project.title} project preview`,
  icon: BriefcaseBusiness,
  features: project.features.slice(0, 2),
  githubUrl: project.githubUrl,
  demoUrl: project.demoUrl
}));

const closingSlides = [
  {
    eyebrow: `${String(projects.length + 4).padStart(2, "0")} · Learning journal`,
    title: "The lessons behind my work",
    text: "I moved from accounting studies into programming through Phitron and full-stack practice.",
    detail: "My stories share the turning points, mistakes, debugging habits, and lessons that shaped my approach.",
    icon: UserRound
  },
  {
    eyebrow: `${String(projects.length + 5).padStart(2, "0")} · A perspective of my own`,
    title: "The accounting lens I bring to software",
    text: "I pay attention to structure, data accuracy, validation, and how decisions affect real workflows.",
    detail: "That background shapes how I think about building reliable, understandable experiences.",
    icon: UserRound
  },
  {
    eyebrow: `${String(projects.length + 6).padStart(2, "0")} · Education`,
    title: "A foundation built step by step",
    text: personalInfo.education.map(({ title }) => title).join(" · "),
    detail: personalInfo.education.map(({ title, institution }) => `${title} — ${institution}`).join(" | "),
    image: publicAsset("assets/certificate-phitron-cse.png"),
    imageAlt: "CSE Fundamentals with Phitron certificate",
    icon: BriefcaseBusiness
  },
  {
    eyebrow: `${String(projects.length + 7).padStart(2, "0")} · Contact & resume`,
    title: "Ready for junior developer opportunities",
    text: "Email, LinkedIn, GitHub, resume download, and a direct contact form are available without leaving the portfolio.",
    detail: `${personalInfo.socials.email} · ${personalInfo.socials.location}`,
    icon: Mail,
    technologies: ["Resume PDF", "Email", "LinkedIn", "GitHub"]
  }
];

const slides = [...introSlides, ...projectSlides, ...closingSlides];
const SECONDS_PER_SLIDE = 4;
const TOUR_DURATION = slides.length * SECONDS_PER_SLIDE;

export default function PortfolioWalkthrough({ onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const activeSlide = Math.min(Math.floor(currentTime / SECONDS_PER_SLIDE), slides.length - 1);

  useEffect(() => {
    if (!isPlaying || currentTime >= TOUR_DURATION) return undefined;
    const timer = window.setTimeout(() => {
      setCurrentTime(Math.min(currentTime + 0.25, TOUR_DURATION));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [currentTime, isPlaying]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setCurrentTime(Math.min(currentTime + SECONDS_PER_SLIDE, TOUR_DURATION));
      if (event.key === "ArrowLeft") setCurrentTime(Math.max(currentTime - SECONDS_PER_SLIDE, 0));
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [currentTime, onClose]);

  const slide = slides[activeSlide];
  const Icon = slide.icon;
  const formatTime = (time) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;

  const seek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (nextTime >= TOUR_DURATION) setIsPlaying(false);
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="walkthrough-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="walkthrough-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="walkthrough-header">
          <span>Portfolio tour · {formatTime(TOUR_DURATION)}</span>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close portfolio preview">
            <X size={19} />
          </button>
        </header>

        <div className="walkthrough-stage" key={activeSlide}>
          <div className="walkthrough-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="walkthrough-slide-layout">
            <div className={`walkthrough-visual${slide.image ? " has-image" : ""}`}>
              {slide.image ? (
                <img src={slide.image} alt={slide.imageAlt} />
              ) : (
                <div className="walkthrough-project-art">
                  <Icon size={34} />
                  <span>{slide.eyebrow}</span>
                  <strong>{slide.title}</strong>
                  <div>{slide.technologies?.slice(0, 4).map((technology) => <i key={technology}>{technology}</i>)}</div>
                </div>
              )}
              {slide.demoUrl && <span className="walkthrough-demo-badge">Live demo</span>}
            </div>
            <div className="walkthrough-copy">
              <span className="walkthrough-icon"><Icon size={24} /></span>
              <span className="walkthrough-eyebrow">{slide.eyebrow}</span>
              <h2 id="walkthrough-title">{slide.title}</h2>
              <p>{slide.text}</p>
              {slide.detail && <p className="walkthrough-detail">{slide.detail}</p>}
              {slide.features?.length > 0 && (
                <ul className="walkthrough-features">
                  {slide.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              )}
              {slide.technologies?.length > 0 && (
                <div className="walkthrough-tags">{slide.technologies.slice(0, 7).map((technology) => <span key={technology}>{technology}</span>)}</div>
              )}
              <div className="walkthrough-links">
                {slide.githubUrl && <a href={slide.githubUrl} target="_blank" rel="noopener noreferrer">Repository <ArrowUpRight size={13} /></a>}
                {slide.demoUrl && <a href={slide.demoUrl} target="_blank" rel="noopener noreferrer">Open demo <ArrowUpRight size={13} /></a>}
              </div>
            </div>
          </div>
        </div>

        <footer className="walkthrough-controls">
          <button type="button" onClick={() => {
            if (currentTime >= TOUR_DURATION) {
              setCurrentTime(0);
              setIsPlaying(true);
            } else {
              setIsPlaying((playing) => !playing);
            }
          }}>
            {currentTime >= TOUR_DURATION ? "Replay" : isPlaying ? "Pause" : "Play"}
          </button>
          <div className="walkthrough-timeline">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={TOUR_DURATION}
              step="0.25"
              value={currentTime}
              onChange={seek}
              aria-label="Website review timeline"
            />
            <span>{formatTime(TOUR_DURATION)}</span>
          </div>
          <button type="button" onClick={() => { setCurrentTime(0); setIsPlaying(true); }}>
            <RotateCcw size={13} /> Restart
          </button>
        </footer>
      </section>
    </div>
  );
}
