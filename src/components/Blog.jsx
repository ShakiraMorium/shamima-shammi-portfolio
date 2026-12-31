import React, { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Camera, Clock3, Pause, Play } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { publicAsset } from '../utils/publicAsset';

const stories = [
  {
    title: "How accounting led me toward code",
    label: "Where I started",
    video: publicAsset("videos/blog-1.mp4")
  },
  {
    title: "Using social media and SEO to connect with audiences",
    label: "Social media marketing",
    video: publicAsset("videos/blog-2.mp4")
  }
];

function BlogStoryVideo({ story }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState('');

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    setPlaybackError('');
    if (!video.paused) {
      video.pause();
      return;
    }

    video.play().catch((error) => {
      if (error.name === 'AbortError') return;
      console.error(`Unable to play blog video "${story.title}".`, error);
      setPlaybackError('Playback could not start. Check your connection and try again.');
    });
  };

  return (
    <div>
      <video
        ref={videoRef}
        className="blog-story-video"
        controls
        preload="metadata"
        playsInline
        aria-label={`Video: ${story.title}`}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setPlaybackError('This video could not load. Check your connection and reload the page.');
        }}
      >
        <source src={story.video} type="video/mp4" />
        Your browser does not support the video element.
      </video>
      <button
        className="blog-story-play-button"
        type="button"
        onClick={togglePlayback}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} video: ${story.title}`}
      >
        {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
        {isPlaying ? 'Pause video' : 'Play video'}
      </button>
      {playbackError && <p className="blog-story-playback-error" role="alert">{playbackError}</p>}
    </div>
  );
}

export default function Blog() {
  const videoUrl = personalInfo.introductionVideo;
  const isEmbed = videoUrl.includes("youtube.com/embed/")
    || videoUrl.includes("player.vimeo.com/");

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
              <span className="skill-icon"><BookOpen size={18} /></span>
              <div>
                <h3>Latest learning stories</h3>
                <p>Two practical notes from my development journey.</p>
              </div>
            </div>
            <div className="blog-story-list">
              {stories.map((story) => (
                <article className="blog-story" key={story.title}>
                  <span>{story.label}</span>
                  <h4>{story.title}</h4>
                  {story.video && (
                    <BlogStoryVideo story={story} />
                  )}
                </article>
              ))}
            </div>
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
                <h3>Personal video introduction</h3>
                <p>A short introduction to my background and the work I enjoy building.</p>
              </div>
            </div>
            <div className="video-duration"><Clock3 size={13} /> Video introduction · 6:20</div>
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
                <video className="blog-video-frame blog-video-local" src={videoUrl} controls preload="metadata" playsInline>
                  Your browser does not support the video element.
                </video>
              )
            ) : (
              <div className="blog-video-placeholder">
                <Camera size={24} />
                <p>A personal introduction video will appear here when one is available.</p>
                <span>Video resume slot</span>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
