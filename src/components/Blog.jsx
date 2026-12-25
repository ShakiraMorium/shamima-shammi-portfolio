import React from 'react';
import { ArrowUpRight, BookOpen, Camera, FileCode2 } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const topics = [
  "Web Development",
  "JavaScript & TypeScript",
  "React Development",
  "Python & Django",
  "Backend Development",
  "Database Management",
  "Programming Tutorials",
  "Learning Journey",
  "Career Development",
  "Professional Growth"
];

export default function Blog() {
  const videoUrl = personalInfo.introductionVideo;
  const isEmbed = videoUrl.includes("youtube.com/embed/") || videoUrl.includes("player.vimeo.com/");

  return (
    <section id="blog" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow"><BookOpen size={15} /> Notes &amp; ideas</span>
          <h2>Blog &amp; learning journal</h2>
          <p>Topics I’m exploring and hope to share through practical notes and tutorials.</p>
        </div>

        <div className="blog-layout">
          <article className="blog-topics-card">
            <div className="blog-card-heading">
              <span className="skill-icon"><FileCode2 size={18} /></span>
              <div>
                <h3>Topics I’m learning and writing about</h3>
                <p>Articles will appear here as they are published.</p>
              </div>
            </div>
            <ul className="blog-topic-list">
              {topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
            <div className="blog-links">
              <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
                Follow my code <ArrowUpRight size={14} />
              </a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </article>

          <article className="blog-video-card">
            <div className="blog-card-heading">
              <span className="skill-icon"><Camera size={18} /></span>
              <div>
                <h3>A short introduction</h3>
                <p>Meet me, hear about my journey, and what I enjoy building.</p>
              </div>
            </div>
            {videoUrl ? (
              isEmbed ? (
                <iframe
                  className="blog-video-frame"
                  src={videoUrl}
                  title="Shamima Akter Shammi's introduction video"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video className="blog-video-frame" src={videoUrl} controls preload="metadata">
                  Your browser does not support the video element.
                </video>
              )
            ) : (
              <div className="blog-video-placeholder">
                <Camera size={24} />
                <p>Introduction video coming soon.</p>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
