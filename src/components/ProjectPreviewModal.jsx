import React, { useEffect } from 'react';
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react';

export default function ProjectPreviewModal({ project, onClose }) {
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
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="project-preview-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="section-eyebrow"><Code2 size={14} /> Project snapshot</span>
            <h2 id="preview-modal-title">{project.title}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close project preview">
            <X size={19} />
          </button>
        </div>

        <div className="project-preview-body">
          {project.image ? (
            <img className="project-preview-image" src={project.image} alt={project.imageAlt} />
          ) : (
            <div className="project-image-unavailable">
              <Code2 size={28} />
              <p>No authentic project image is available in the public repository.</p>
            </div>
          )}
          <div>
            <span className="project-category">{project.category} · {project.status}</span>
            <p className="project-overview">{project.overview}</p>
            <h3>Problem addressed</h3>
            <p>{project.problem}</p>
            <h3>My contribution</h3>
            <p>{project.contribution}</p>
            <ul>
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <div className="project-tech-list">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        </div>

        <div className="project-preview-actions">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            View repository <ArrowUpRight size={15} />
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Open live demo <ExternalLink size={14} />
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
