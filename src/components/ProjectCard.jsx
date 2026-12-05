import { useRef } from 'react';
import { ArrowUpRightIcon, GithubIcon, GlobeIcon, ChatIcon } from './Icons.jsx';

function Visual({ project, lang }) {
  return (
    <div className="card-visual" style={{ '--accent': project.accent }}>
      <div className="card-visual-window">
        <div className="card-visual-bar"><i /><i /><i /></div>
        <div className="card-visual-name">{project.name[lang]}</div>
        <div className="card-visual-tags">{project.tags.slice(0, 3).join(' · ')}</div>
      </div>
    </div>
  );
}

function StatusBadge({ badge, lang }) {
  if (!badge) return null;
  // pour « en ligne », le point vert animé remplace l'emoji
  const label = badge.type === 'live' ? badge[lang].replace(/^\p{Extended_Pictographic}\s*/u, '') : badge[lang];
  return (
    <span className={`status status-${badge.type}`}>
      {badge.type === 'live' && <span className="ping-dot small" aria-hidden="true" />}
      {label}
    </span>
  );
}

function linkKind(url, t) {
  if (url.includes('github.com')) return { label: t.source, Icon: GithubIcon };
  if (url.includes('wa.me')) return { label: t.tryIt, Icon: ChatIcon };
  return { label: t.website, Icon: GlobeIcon };
}

export default function ProjectCard({ project: p, lang, t }) {
  const ref = useRef(null);
  const { label, Icon } = linkKind(p.link, t);

  const onPointerMove = e => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <article className="card" ref={ref} onPointerMove={onPointerMove}>
      <div className="card-spot" aria-hidden="true" />
      {p.img
        ? <div className="card-media"><img src={p.img} alt="" loading="lazy" /></div>
        : <Visual project={p} lang={lang} />}
      <div className="card-body">
        <div className="card-head">
          <h3 className="card-title">{p.name[lang]}</h3>
          <div className="card-head-right">
            <StatusBadge badge={p.badge} lang={lang} />
            <a className="card-arrow" href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`${t.open} ${p.name[lang]}`}>
              <ArrowUpRightIcon className="icon-sm" />
            </a>
          </div>
        </div>
        <p className="card-desc">{p.desc[lang]}</p>
        <div className="card-foot">
          <div className="card-tags">
            {p.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <a className="link-badge" href={p.link} target="_blank" rel="noopener noreferrer">
            <Icon className="icon-xs" /> {label}
          </a>
        </div>
      </div>
    </article>
  );
}
