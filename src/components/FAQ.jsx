import React from 'react';
import { ArrowUpRight, HelpCircle } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const questions = [
  {
    question: 'What kind of work do you do?',
    answer: 'I build responsive web applications, connecting React interfaces with backend services and APIs.'
  },
  {
    question: 'What technologies have you used in your projects?',
    answer: 'My hands-on work includes React, REST APIs, Django, Express, and databases. Visit the Skills section for more detail.',
    link: { label: 'Explore my skills', href: '#skills' }
  },
  {
    question: 'What experience does this portfolio show?',
    answer: 'It highlights projects built through my coursework, training, and independent practice. I am looking for a junior developer opportunity to keep growing with a team.'
  },
  {
    question: 'Can I review your projects and source code?',
    answer: 'Yes. Open a project card to preview its interface, read the project breakdown, and follow the repository link.'
  },
  {
    question: 'How can I contact you about an opportunity?',
    answer: 'You can email me or connect with me on LinkedIn.',
    link: { label: 'Email me', href: `mailto:${personalInfo.socials.email}` },
    secondaryLink: { label: 'Connect on LinkedIn', href: personalInfo.socials.linkedin, external: true }
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="section-shell section-shell-alt faq-section">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><HelpCircle size={15} /> Good to know</span>
          <h2>Frequently asked questions</h2>
          <p>Quick answers about my work, background, and how to get in touch.</p>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer, link, secondaryLink }) => (
            <details className="faq-item" key={question}>
              <summary>{question}</summary>
              <div className="faq-answer">
                <p>{answer}</p>
                {link && (
                  <div className="faq-links">
                    <a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener noreferrer' : undefined}>
                      {link.label} <ArrowUpRight size={14} />
                    </a>
                    {secondaryLink && (
                      <a href={secondaryLink.href} target="_blank" rel="noopener noreferrer">
                        {secondaryLink.label} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
