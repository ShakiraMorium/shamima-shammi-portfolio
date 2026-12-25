import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/personalInfo';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState(initialForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, subject, message } = formData;
    const mailto = `mailto:${personalInfo.socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Hello Shamima,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    )}`;
    window.location.href = mailto;
    onShowToast?.("Your email app will open with the message ready to send.", "info");
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  return (
    <section id="contact" className="section-shell section-shell-alt">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><Send size={15} /> Get in touch</span>
          <h2>Let’s build something useful</h2>
          <p>I’d be happy to talk about developer roles, collaborations, or a project idea.</p>
        </div>

        <div className="contact-layout">
          <aside className="contact-details">
            <p className="contact-invitation">Have an opportunity or want to learn more about my work? Send me a message or connect through one of my profiles.</p>
            <a className="contact-detail-link" href={`mailto:${personalInfo.socials.email}`}>
              <span className="skill-icon"><Mail size={17} /></span>
              <span><small>Email</small><strong>{personalInfo.socials.email}</strong></span>
              <ArrowUpRight size={15} />
            </a>
            <a className="contact-detail-link" href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="skill-icon"><LinkedinIcon className="w-[17px] h-[17px]" /></span>
              <span><small>LinkedIn</small><strong>Connect professionally</strong></span>
              <ArrowUpRight size={15} />
            </a>
            <a className="contact-detail-link" href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
              <span className="skill-icon"><GithubIcon className="w-[17px] h-[17px]" /></span>
              <span><small>GitHub</small><strong>Explore my repositories</strong></span>
              <ArrowUpRight size={15} />
            </a>
            <p className="contact-location"><MapPin size={15} /> {personalInfo.socials.location}</p>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>Your name
                <input name="name" value={formData.name} onChange={updateField} autoComplete="name" required />
              </label>
              <label>Your email
                <input type="email" name="email" value={formData.email} onChange={updateField} autoComplete="email" required />
              </label>
            </div>
            <label>Subject
              <input name="subject" value={formData.subject} onChange={updateField} required />
            </label>
            <label>Message
              <textarea name="message" rows="5" value={formData.message} onChange={updateField} required />
            </label>
            <div className="contact-form-footer">
              <p>This form opens your email app; your message is sent only when you choose to send it.</p>
              <button className="button-primary" type="submit">Prepare email <Send size={15} /></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
