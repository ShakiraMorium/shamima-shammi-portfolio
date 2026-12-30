import React, { useState } from 'react';
import { Award, ExternalLink, GraduationCap, X } from 'lucide-react';
import { certificates } from '../data/certificates';
import { personalInfo } from '../data/personalInfo';

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="education" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><GraduationCap size={15} /> Education &amp; training</span>
          <h2>Education &amp; certifications</h2>
          <p>Academic study and completed learning programs that have shaped my development journey.</p>
        </div>

        <div className="education-grid">
          {personalInfo.education.map(({ title, institution, type }) => (
            <article className="education-card" key={`${title}-${institution}`} data-scroll-reveal>
              <span className="education-card-icon"><GraduationCap size={18} /></span>
              <span className="project-category">{type}</span>
              <h3>{title}</h3>
              <p>{institution}</p>
            </article>
          ))}
        </div>

        <div className="credential-block">
          <h3 className="credential-heading"><Award size={18} /> Certificate available</h3>
          {certificates.map((certificate) => (
            <article className="credential-card" key={certificate.id}>
              <button
                type="button"
                className="credential-image-button"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`View ${certificate.title} certificate`}
              >
                <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
              </button>
              <div>
                <h4>{certificate.title}</h4>
                <p>{certificate.issuer} · {certificate.period}</p>
                <p>{certificate.description}</p>
                <a href={certificate.verificationUrl} target="_blank" rel="noopener noreferrer">
                  Certificate information <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCertificate && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedCertificate(null)}>
          <section className="certificate-dialog" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2 id="certificate-title">{selectedCertificate.title}</h2>
              <button type="button" className="icon-button" onClick={() => setSelectedCertificate(null)} aria-label="Close certificate preview"><X size={19} /></button>
            </div>
            <img src={selectedCertificate.image} alt={`${selectedCertificate.title} certificate`} />
          </section>
        </div>
      )}
    </section>
  );
}
