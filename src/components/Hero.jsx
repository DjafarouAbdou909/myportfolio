import { useState } from 'react';
import BlurFade from './BlurFade.jsx';
import { DownloadIcon, ArrowRightIcon } from './Icons.jsx';
import { CV_LINKS } from '../data/config.js';

const D = 0.04;

function Avatar() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      <span className="avatar-ring" aria-hidden="true" />
      <span className="avatar-ring delay" aria-hidden="true" />
      {failed
        ? <span className="avatar-fallback">DA</span>
        : <img src="/avatar.jpg" alt="Djafarou Abdou" width="128" height="128" onError={() => setFailed(true)} />}
    </div>
  );
}

export default function Hero({ t, lang }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-text">
        <BlurFade delay={D} as="h1" className="hero-title">{t.greeting}</BlurFade>
        <BlurFade delay={D} as="p" className="hero-tagline">{t.tagline}</BlurFade>
        <BlurFade delay={D * 2}>
          <span className="location-pill">
            <span className="ping-dot" aria-hidden="true" />
            {t.location}
            <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
          </span>
        </BlurFade>
        <BlurFade delay={D * 2.5} className="hero-actions">
          <a className="btn btn-primary" href={CV_LINKS[lang]} target="_blank" rel="noopener noreferrer">
            <DownloadIcon className="icon-sm nudge-down" /> {t.downloadCv}
          </a>
          <a className="btn btn-ghost-text" href="#projects">
            {t.seeProjects} <ArrowRightIcon className="icon-xs nudge-right" />
          </a>
        </BlurFade>
      </div>
      <BlurFade delay={D} className="hero-avatar">
        <Avatar />
      </BlurFade>
    </section>
  );
}
