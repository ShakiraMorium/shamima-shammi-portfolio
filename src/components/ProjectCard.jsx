import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Code2,
  ExternalLink,
  Film,
  HandHeart,
  Heart,
  LibraryBig,
  PawPrint,
  ShoppingBag
} from 'lucide-react';
import { GithubIcon } from './Icons';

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

  return (
    <article className="project-card">
      <button
        className={`project-visual${project.image ? ' has-image' : ''}`}
        type="button"
        onClick={() => onPreviewFrontPage?.(project)}
        aria-label={`View project overview for ${project.title}`}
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
        <span className="project-visual-action"><ArrowUpRight size={16} /> Project overview</span>
      </button>

      <div className="project-card-content">
        <div className="project-title-row">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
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
          <button type="button" className="project-details-link" onClick={() => onOpenCaseStudy?.(project)}>
            <BookOpen size={15} /> Details
          </button>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}>
            <GithubIcon className="project-github-icon" /> GitHub <ArrowUpRight size={14} />
          </a>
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
