import React from 'react';
import { BadgeCheck, Languages, ListChecks, Sparkles } from 'lucide-react';

const strengths = [
  {
    icon: ListChecks,
    title: "Data-before-interface",
    detail: "I ask what record, state, validation, or permission is needed before shaping the screen that uses it."
  },
  {
    icon: Languages,
    title: "Explain it in simple English",
    detail: "An API is an interface: the frontend sends a specific request, and the backend finds the needed data and returns a clear response."
  },
  {
    icon: BadgeCheck,
    title: "Accountability as a habit",
    detail: "My accounting background encourages me to verify the result, document assumptions, and treat edge cases as part of the product."
  }
];

export default function Unique() {
  return (
    <section id="unique" className="section-shell section-shell-alt unique-section">
      <div className="section-container">
        <div className="section-heading unique-heading">
          <span className="section-eyebrow"><Sparkles size={15} /> The “you” section</span>
          <h2>The accounting lens I bring to software</h2>
          <p>My path is not only about switching careers. It is about carrying a habit of structure, verification, and clarity into every application I build.</p>
        </div>
        <div className="unique-grid">
          {strengths.map(({ icon: Icon, title, detail }, index) => (
            <article className={`unique-card${index === 0 ? ' unique-card-featured' : ''}`} key={title} data-scroll-reveal>
              <div className="unique-card-top">
                <span className="unique-card-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="skill-icon unique-icon"><Icon size={19} /></span>
              </div>
              <div className="unique-card-copy">
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
