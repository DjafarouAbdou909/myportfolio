import { useEffect, useState } from 'react';
import { i18n } from './data/i18n.js';
import SnakeBand from './components/SnakeBand.jsx';
import Hero from './components/Hero.jsx';
import { About, Experience, Achievements, Education, Skills, Contact } from './components/Sections.jsx';
import Projects from './components/Projects.jsx';
import Dock from './components/Dock.jsx';

function load(key, allowed, fallback) {
  try {
    const v = localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ }
}

export default function App() {
  const [lang, setLang] = useState(() => load('lang', ['fr', 'en'], 'en'));
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  const t = i18n[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    save('lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    // couleur de la barre du navigateur mobile
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#131313' : '#ffffff');
    save('theme', theme);
  }, [theme]);

  return (
    <>
      <SnakeBand />
      <main className="container">
        <Hero t={t} lang={lang} />
        <About t={t} lang={lang} />
        <Experience t={t} lang={lang} />
        <Achievements t={t} lang={lang} />
        <Education t={t} lang={lang} />
        <Skills t={t} />
        <Projects t={t} lang={lang} />
        <Contact t={t} />
      </main>
      <Dock t={t} lang={lang} onLang={setLang} theme={theme} onTheme={setTheme} />
    </>
  );
}
