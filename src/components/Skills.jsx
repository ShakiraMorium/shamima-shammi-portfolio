import React, { useState } from 'react';
import { Binary, Code2, Database, GitBranch, Server, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  fundamentals: Binary,
  additional: GitBranch
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const tabs = [
    { id: 'all', label: 'All skills' },
    ...skillCategories.map(({ id, title }) => ({ id, label: title }))
  ];
  const visibleCategories = activeTab === 'all'
    ? skillCategories
    : skillCategories.filter(({ id }) => id === activeTab);

  return (
    <section id="skills" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><Sparkles size={15} /> Technical toolkit</span>
          <h2>Skills &amp; technologies</h2>
          <p>A practical overview of the tools and concepts I work with.</p>
        </div>

        <div className="skill-filters" role="group" aria-label="Filter skills by category">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              aria-pressed={activeTab === id}
              className={`skill-filter${activeTab === id ? ' is-active' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="skill-grid">
          {visibleCategories.map(({ id, title, description, skills }) => {
            const Icon = categoryIcons[id];
            return (
              <article className="skill-card" key={id}>
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={19} /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
                <ul className="skill-list">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
