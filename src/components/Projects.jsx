import { useState } from 'react';
import { projects } from '../data/projects.js';
import BlurFade from './BlurFade.jsx';
import ProjectCard from './ProjectCard.jsx';
import { SearchIcon } from './Icons.jsx';

const D = 0.04;

export default function Projects({ t, lang }) {
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = projects.filter(p =>
    p.name[lang].toLowerCase().includes(q) ||
    p.tags.some(tg => tg.toLowerCase().includes(q)) ||
    p.desc[lang].toLowerCase().includes(q)
  );

  return (
    <section id="projects" className="section">
      <div className="section-center">
        <BlurFade delay={D}>
          <span className="section-pill">{t.projectsPill}</span>
        </BlurFade>
        <BlurFade delay={D * 2} as="h2" className="big-title">{t.projTitle}</BlurFade>
        <BlurFade delay={D * 3} as="p" className="big-sub">{t.projSub}</BlurFade>
      </div>

      <BlurFade delay={D * 4}>
        <label className="search">
          <SearchIcon className="icon-sm" />
          <input
            type="search"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </BlurFade>

      {filtered.length === 0
        ? <p className="empty">{t.noResults}</p>
        : (
          <div className="project-grid">
            {filtered.map((p, i) => (
              <BlurFade key={p.link} delay={D * 5 + (i % 2) * 0.05} className="project-cell">
                <ProjectCard project={p} lang={lang} t={t} />
              </BlurFade>
            ))}
          </div>
        )}
    </section>
  );
}
