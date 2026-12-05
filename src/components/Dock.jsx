import { CV_LINKS } from '../data/config.js';
import { SOCIAL } from '../data/profile.js';
import { HomeIcon, GridIcon, GithubIcon, LinkedinIcon, FileIcon, SunIcon, MoonIcon } from './Icons.jsx';

function DockLink({ href, tip, external, children }) {
  return (
    <a
      className="dock-item"
      href={href}
      data-tip={tip}
      aria-label={tip}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

function DockButton({ onClick, tip, children }) {
  return (
    <button type="button" className="dock-item" onClick={onClick} data-tip={tip} aria-label={tip}>
      {children}
    </button>
  );
}

export default function Dock({ t, lang, onLang, theme, onTheme }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return (
    <nav className="dock-wrap" aria-label="Navigation">
      <div className="dock">
        <DockLink href="#hero" tip={t.nav.home}><HomeIcon /></DockLink>
        <DockLink href="#projects" tip={t.nav.projects}><GridIcon /></DockLink>
        <span className="dock-sep" aria-hidden="true" />
        <DockLink href={SOCIAL.github} tip="GitHub" external><GithubIcon /></DockLink>
        <DockLink href={SOCIAL.linkedin} tip="LinkedIn" external><LinkedinIcon /></DockLink>
        <DockLink href={CV_LINKS[lang]} tip={t.nav.cv} external><FileIcon /></DockLink>
        <span className="dock-sep" aria-hidden="true" />
        <DockButton onClick={() => onLang(lang === 'fr' ? 'en' : 'fr')} tip={t.nav.lang}>
          <span className="dock-lang">{lang === 'fr' ? 'EN' : 'FR'}</span>
        </DockButton>
        <DockButton onClick={() => onTheme(nextTheme)} tip={nextTheme === 'light' ? t.nav.themeLight : t.nav.themeDark}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </DockButton>
      </div>
    </nav>
  );
}
