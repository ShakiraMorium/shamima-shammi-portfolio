import React from 'react';
import {
  BookOpen,
  CalendarDays,
  Code2,
  ExternalLink,
  Eye,
  Film,
  HandHeart,
  Heart,
  LibraryBig,
  PawPrint,
  ShoppingBag
} from 'lucide-react';

const projectIcons = {
  'phi-mart': ShoppingBag,
  eventhive: CalendarDays,
  'pet-adoption-shop': PawPrint,
  'hopebridge-charity': HandHeart,
  'movie-theater': Film,
  'library-management': LibraryBig,
  'north-vibe': Heart
};

export default function ProjectCard({ project, onOpenCaseStudy, onPreviewFrontPage }) {
  const Icon = projectIcons[project.id] || Code2;
  const openPreviewFromCard = (event) => {
    if (event.target.closest('button, a')) return;
    onPreviewFrontPage?.(project);
  };

  return (
    <article
      className="project-card"
      data-scroll-reveal
      onClick={openPreviewFromCard}
    >
      <button
        className={`project-visual${project.image ? ' has-image' : ''}`}
        type="button"
        onClick={() => onPreviewFrontPage?.(project)}
        aria-label={`Preview ${project.title} project design`}
      >
        {project.image ? (
          <img src={project.image} alt={project.imageAlt} loading="lazy" />
        ) : (
          <span className="project-visual-placeholder" aria-hidden="true">
            <Icon size={34} strokeWidth={1.4} />
            <span>{project.technologies[0] || project.status}</span>
          </span>
        )}
        <span className="project-status">{project.status}</span>
        <span className="project-visual-action"><Eye size={16} /> Preview design</span>
      </button>

      <div className="project-card-content">
        <div className="project-title-row">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>
              <button
                type="button"
                className="project-title-preview"
                onClick={() => onPreviewFrontPage?.(project)}
                aria-label={`Preview ${project.title} design`}
              >
                {project.title}
              </button>
            </h3>
          </div>
          <span className="project-title-icon" aria-hidden="true"><Icon size={18} /></span>
        </div>
        <p className="project-overview">{project.overview}</p>

        <div className="project-feature-list">
          {project.features.slice(0, 2).map((feature) => (
            <p key={feature}><span aria-hidden="true">—</span>{feature}</p>
          ))}
        </div>

        <div className="project-tech-list" aria-label="Technologies">
          {project.technologies.length > 0
            ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
            : <span>Technology details pending</span>}
        </div>

        <div className="project-card-actions">
          <button type="button" className="project-details-link" onClick={() => onPreviewFrontPage?.(project)}>
            <Eye size={15} /> Design preview
          </button>
          <button type="button" className="project-details-link" onClick={() => onOpenCaseStudy?.(project)}>
            <BookOpen size={15} /> Details
          </button>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}>
              <ExternalLink size={14} /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
