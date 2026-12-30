import React, { useState } from 'react';
import { Code2, FolderGit2 } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

const filters = [
  { id: 'featured', label: 'Featured projects' },
  { id: 'all', label: 'All projects' },
  { id: 'Full-Stack', label: 'Full-stack' },
  { id: 'Frontend', label: 'Frontend' },
  { id: 'Backend', label: 'Backend' }
];

export default function Projects({ onOpenCaseStudy, onPreviewFrontPage }) {
  const [filter, setFilter] = useState('featured');
  const filteredProjects = filter === 'featured'
    ? projects.filter(({ featured }) => featured)
    : filter === 'all'
      ? projects
      : projects.filter(({ category }) => category === filter);

  return (
    <section id="projects" className="section-shell section-shell-alt">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><FolderGit2 size={15} /> Selected work</span>
          <h2>Projects built to solve practical problems</h2>
          <p>Explore the code, the purpose behind each project, and the implementation details.</p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by type">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`skill-filter${filter === id ? ' is-active' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              onPreviewFrontPage={onPreviewFrontPage}
            />
          ))}
        </div>

        <p className="project-note">
          <Code2 size={15} />
          Project previews use images from the original repositories when available. No mock screenshots are used.
        </p>
      </div>
    </section>
  );
}
