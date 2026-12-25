import React, { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <article
        className="case-study-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <span className="section-eyebrow">{project.category} · {project.status}</span>
            <h2 id="case-study-title">{project.title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close project details">
            <X size={19} />
          </button>
        </header>

        <div className="case-study-content">
          <p className="project-overview">{project.overview}</p>

          {project.image && (
            <img className="project-preview-image" src={project.image} alt={project.imageAlt} />
          )}

          <section>
            <h3>Purpose &amp; problem</h3>
            <p>{project.problem}</p>
          </section>
          <section>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
          </section>
          <section>
            <h3>Features</h3>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>
          <section>
            <h3>Technology</h3>
            <div className="project-tech-list">
              {project.technologies.length > 0
                ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
                : <span>Not published in the repository yet</span>}
            </div>
          </section>
        </div>

        <footer className="project-preview-actions">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <GithubIcon className="w-[15px] h-[15px]" /> GitHub repository <ArrowUpRight size={14} />
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} /> Live demo
            </a>
          )}
        </footer>
      </article>
    </div>
  );
}
