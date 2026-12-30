import React from 'react';
import { ArrowDownRight, Database, GraduationCap, Layers3, Lightbulb, Route } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const focusAreas = [
  { icon: Layers3, title: 'Full-stack learning', detail: 'Connecting React interfaces with server-side applications.' },
  { icon: Database, title: 'APIs & data', detail: 'Working with REST APIs and databases in practical projects.' },
  { icon: Lightbulb, title: 'Always curious', detail: 'Building, reflecting, and learning with each new challenge.' }
];

export default function About() {
  return (
    <section id="about" className="section-shell section-shell-alt">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><Route size={15} /> A little about me</span>
          <h2>Business foundations. A developer’s curiosity.</h2>
          <p>My path into development is shaped by formal study, hands-on learning, and a desire to keep growing.</p>
        </div>

        <div className="about-layout">
          <article className="about-story">
            <p className="about-lead">{personalInfo.about.lead}</p>
            <div className="about-story-grid">
              {personalInfo.about.paragraphs.map((paragraph, index) => (
                <div className="about-story-step" key={paragraph}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{paragraph}</p>
                </div>
              ))}
            </div>
            <a className="text-link" href="#education">Explore my education <ArrowDownRight size={15} /></a>
          </article>

          <div className="about-side">
            <article className="education-highlight">
              <span className="skill-icon"><GraduationCap size={20} /></span>
              <span className="section-eyebrow">Academic background</span>
              <h3>{personalInfo.about.academicEducation.degree} in {personalInfo.about.academicEducation.major}</h3>
              <p>{personalInfo.about.academicEducation.institution}</p>
              <p className="about-muted">{personalInfo.about.academicEducation.description}</p>
            </article>

            <div className="about-focus-list">
              {focusAreas.map(({ icon: Icon, title, detail }) => (
                <article className="about-focus-item" key={title}>
                  <Icon size={17} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
