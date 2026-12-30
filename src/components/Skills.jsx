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

const skillLogos = {
  HTML: "html5/html5-original",
  CSS: "css3/css3-original",
  JavaScript: "javascript/javascript-original",
  React: "react/react-original",
  TypeScript: "typescript/typescript-original",
  "Node.js": "nodejs/nodejs-original",
  "Express.js": "express/express-original",
  Python: "python/python-original",
  Django: "django/django-plain",
  PostgreSQL: "postgresql/postgresql-original",
  MongoDB: "mongodb/mongodb-original",
  C: "c/c-original",
  "C++": "cplusplus/cplusplus-original",
  Git: "git/git-original",
  GitHub: "github/github-original",
  "Three.js": "threejs/threejs-original"
};

const allSkills = [...new Set(skillCategories.flatMap(({ skills }) => skills))];

function SkillMarquee({ skills, direction }) {
  const renderSkills = (copy) => (
    <span className="skill-marquee-group" key={copy} aria-hidden={copy === "duplicate"}>
      {skills.map((skill) => (
        <span className="skill-marquee-item" key={`${copy}-${skill}`}>
          {skillLogos[skill] ? (
            <img
              src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skillLogos[skill]}.svg`}
              alt=""
              loading="lazy"
            />
          ) : (
            <span className="skill-marquee-fallback" aria-hidden="true">{skill.slice(0, 2).toUpperCase()}</span>
          )}
          <span>{skill}</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="skill-marquee-row">
      <div className={`skill-marquee-track ${direction}`}>
        {renderSkills("original")}
        {renderSkills("duplicate")}
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [flippedCards, setFlippedCards] = useState([]);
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

        <div className="skill-marquee" role="region" aria-label="Scrolling skills showcase">
          <SkillMarquee skills={allSkills} direction="moves-left" />
          <SkillMarquee skills={allSkills} direction="moves-right" />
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
            const isFlipped = flippedCards.includes(id);
            return (
              <button
                type="button"
                className={`skill-card-flip skill-card-${id}${isFlipped ? ' is-flipped' : ''}`}
                key={id}
                aria-pressed={isFlipped}
                aria-label={`${isFlipped ? 'Show' : 'Flip'} ${title} skill card`}
                onClick={() => setFlippedCards((current) => current.includes(id)
                  ? current.filter((cardId) => cardId !== id)
                  : [...current, id])}
              >
                <span className="skill-card-inner">
                  <span className="skill-card-face skill-card-front">
                    <span className="skill-card-heading">
                      <span className="skill-icon"><Icon size={21} /></span>
                      <span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </span>
                    </span>
                    <span className="skill-card-count">{skills.length} skills</span>
                    <span className="skill-card-action">Flip to view <span aria-hidden="true">↻</span></span>
                  </span>
                  <span className="skill-card-face skill-card-back">
                    <span className="skill-card-heading">
                      <span className="skill-icon"><Icon size={21} /></span>
                      <span><h3>{title}</h3><p>Tools and concepts</p></span>
                    </span>
                    <span className="skill-logo-grid">
                      {skills.map((skill) => (
                        <span className="skill-logo-item" key={skill}>
                          {skillLogos[skill] ? (
                            <img
                              src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skillLogos[skill]}.svg`}
                              alt=""
                              loading="lazy"
                            />
                          ) : (
                            <span className="skill-logo-fallback" aria-hidden="true">{skill.slice(0, 2).toUpperCase()}</span>
                          )}
                          <span>{skill}</span>
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
