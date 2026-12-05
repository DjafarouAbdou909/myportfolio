import BlurFade from './BlurFade.jsx';
import RichText from './RichText.jsx';
import { ArrowUpRightIcon, LinkedinIcon, ChevronIcon } from './Icons.jsx';
import { about, experience, achievements, education, skills, SOCIAL } from '../data/profile.js';

const D = 0.04;

export function About({ t, lang }) {
  return (
    <section id="about" className="section">
      <BlurFade delay={D * 3} as="h2" className="section-title">{t.about}</BlurFade>
      <BlurFade delay={D * 4} className="prose">
        {about[lang].map((p, i) => <p key={i}><RichText text={p} /></p>)}
      </BlurFade>
    </section>
  );
}

export function Experience({ t, lang }) {
  return (
    <section id="experience" className="section">
      <BlurFade delay={D * 5} as="h2" className="section-title">{t.experience}</BlurFade>
      <div className="rows">
        {experience.map((x, i) => (
          <BlurFade key={x.company + x.period.en} delay={D * 6 + i * 0.05}>
            <details className="job">
              <summary className="row">
                <span className="row-logo" aria-hidden="true">{x.initials}</span>
                <span className="row-body">
                  <span className="row-title">
                    {x.company}
                    <ChevronIcon className="icon-xs job-chevron" />
                  </span>
                  <span className="row-sub">{x.role[lang]}</span>
                </span>
                <span className="row-meta">{x.period[lang]}</span>
              </summary>
              <ul className="job-tasks">
                {x.tasks[lang].map(task => <li key={task}>{task}</li>)}
              </ul>
            </details>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

export function Achievements({ t, lang }) {
  return (
    <section id="achievements" className="section">
      <BlurFade delay={D * 5} as="h2" className="section-title">{t.achievements}</BlurFade>
      <div className="rows">
        {achievements.map((a, i) => {
          const content = (
            <>
              <span className="row-logo emoji" aria-hidden="true">{a.icon}</span>
              <span className="row-body">
                <span className="row-title">
                  {a.title[lang]}
                  {a.link && <ArrowUpRightIcon className="icon-xs row-arrow" />}
                </span>
                <span className="row-sub">{a.subtitle[lang]}</span>
              </span>
              <span className="row-meta">{a.tag}</span>
            </>
          );
          return (
            <BlurFade key={a.title.en} delay={D * 6 + i * 0.05}>
              {a.link
                ? <a className="row row-link" href={a.link} target="_blank" rel="noopener noreferrer">{content}</a>
                : <div className="row">{content}</div>}
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}

export function Education({ t, lang }) {
  return (
    <section id="education" className="section">
      <BlurFade delay={D * 7} as="h2" className="section-title">{t.education}</BlurFade>
      <div className="rows">
        {education.map((e, i) => (
          <BlurFade key={e.school} delay={D * 8 + i * 0.05}>
            <div className="row">
              <span className="row-logo" aria-hidden="true">{e.initials}</span>
              <span className="row-body">
                <span className="row-title">{e.school}</span>
                <span className="row-sub">{e.degree[lang]}</span>
              </span>
              <span className="row-meta">{e.period[lang]}</span>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

export function Skills({ t }) {
  return (
    <section id="skills" className="section">
      <BlurFade delay={D * 9} as="h2" className="section-title">{t.skills}</BlurFade>
      <div className="chips">
        {skills.map((s, i) => (
          <BlurFade key={s} delay={D * 10 + i * 0.03}>
            <span className="chip lift">{s}</span>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

export function Contact({ t }) {
  return (
    <section id="contact" className="section section-center">
      <BlurFade delay={D}>
        <span className="section-pill">{t.contactPill}</span>
      </BlurFade>
      <BlurFade delay={D * 2} as="h2" className="big-title">{t.contactTitle}</BlurFade>
      <BlurFade delay={D * 3} as="p" className="big-sub">{t.contactText}</BlurFade>
      <BlurFade delay={D * 4}>
        <a className="btn btn-primary" href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
          <LinkedinIcon className="icon-sm" /> {t.contactCta}
        </a>
      </BlurFade>
    </section>
  );
}
