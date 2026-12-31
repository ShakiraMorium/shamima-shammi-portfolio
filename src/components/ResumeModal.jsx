import React, { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { publicAsset } from '../utils/publicAsset';

const resumeUrl = publicAsset('Shamima_Shammi_Resume.pdf');

export default function ResumeModal({ onClose }) {
  const previewRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const printResume = () => {
    if (previewRef.current?.contentWindow) {
      previewRef.current.contentWindow.print();
    } else {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="modal-backdrop resume-backdrop" role="presentation" onClick={onClose}>
      <section
        className="resume-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-preview-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header resume-header">
          <div>
            <span className="section-eyebrow"><FileText size={14} /> Resume / CV</span>
            <h2 id="resume-preview-title">{personalInfo.name}</h2>
          </div>
          <div className="resume-actions">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> View PDF</a>
            <a href={resumeUrl} download="Shamima_Akter_Shammi_Resume.pdf"><Download size={15} /> Download</a>
            <button type="button" onClick={printResume}><Printer size={15} /> Print</button>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close resume preview"><X size={19} /></button>
          </div>
        </header>
        <iframe
          ref={previewRef}
          className="resume-document"
          src={resumeUrl}
          title={`${personalInfo.name} resume PDF`}
        />
        <p className="resume-viewer-note">
          If the preview does not appear, use View PDF to open it in your browser. The PDF viewer also offers print and save options.
        </p>
      </section>
    </div>
  );
}
