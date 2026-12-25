import { useEffect, useState } from 'react';
import { areas, jobs, profile, projects, stack, ui, type AreaId, type Lang } from './data';

const pending = (value: string) => value.startsWith('[');
const areaName = (id: AreaId) => areas.find((a) => a.id === id)?.name;

/** A link still to be filled in renders as text, so no broken links get published. */
function Link({ href, children }: { href: string; children: string }) {
  const target = href.replace('mailto:', '');
  if (pending(target)) return <span className="pending">{children}: {target}</span>;
  return <a href={href}>{children}</a>;
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => (new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es'));
  const [light, setLight] = useState(false);
  const [area, setArea] = useState<AreaId | null>(null);
  const [jobId, setJobId] = useState(jobs.at(-1)?.id);
  const [filter, setFilter] = useState<string | null>(null);

  const job = jobs.find((j) => j.id === jobId);
  // What lights up: the open area or, if none, the areas of the selected job.
  const lit: AreaId[] = area ? [area] : (job?.areas ?? []);
  const shown = projects.filter((p) => !filter || p.tech.includes(filter));
  const techs = [...new Set(projects.flatMap((p) => p.tech))];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${profile.name} | ${profile.role[lang]}`;
    history.replaceState(null, '', location.pathname + (lang === 'en' ? '?lang=en' : '') + location.hash);
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
  }, [light]);

  return (
    <>
      <a className="skip" href="#main">{ui.skip[lang]}</a>
      <header className="bar">
        <div>
          <span className="muted">{profile.role[lang]}</span>
        </div>
        <nav>
          <a href="#capacidades">{ui.areas[lang]}</a>
          <a href="#experiencia">{ui.experience[lang]}</a>
          <a href="#proyectos">{ui.projects[lang]}</a>
          <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} lang={lang === 'es' ? 'en' : 'es'}>
            {lang === 'es' ? 'English' : 'Español'}
          </button>
          <button onClick={() => setLight(!light)}>{light ? ui.dark[lang] : ui.light[lang]}</button>
        </nav>
      </header>

      <main id="main">
        <section className="panel" aria-labelledby="titulo">
          <h1 id="titulo">{profile.name}</h1>
          <p>{profile.summary[lang]}</p>
          <ol className="map" aria-label={ui.map[lang]}>
            {stack.map((node) => {
              const active = node.areas.filter((a) => lit.includes(a));
              return (
                <li key={node.label.es} className={active.length ? 'on' : ''}>
                  <strong>{node.label[lang]}</strong>
                  {active.map((a) => <span key={a} className={`chip ${a}`}>{areaName(a)}</span>)}
                </li>
              );
            })}
          </ol>
        </section>

        <section id="capacidades">
          <h2>{ui.areas[lang]}</h2>
          <p className="muted">{ui.areasHint[lang]}</p>
          <div className="grid">
            {areas.map((a) => (
              <article key={a.id} className={`panel service ${a.id} ${lit.includes(a.id) ? 'on' : ''}`}>
                <h3>
                  <button aria-expanded={area === a.id} aria-controls={`detalle-${a.id}`} onClick={() => setArea(area === a.id ? null : a.id)}>
                    {a.name}
                    <span aria-hidden="true">{area === a.id ? '−' : '+'}</span>
                  </button>
                </h3>
                <p className="tags">{a.tech.join(', ')}</p>
                <ul id={`detalle-${a.id}`} hidden={area !== a.id}>
                  {a.skills.map((s) => <li key={s.es}>{s[lang]}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experiencia">
          <h2>{ui.experience[lang]}</h2>
          <div className="panel">
            <div className="timeline">
              {jobs.map((j) => (
                <button key={j.id} aria-pressed={j.id === jobId} onClick={() => { setJobId(j.id); setArea(null); }}>
                  <span className="muted">{j.period[lang]}</span>
                  <strong>{j.role[lang]}</strong>
                </button>
              ))}
            </div>
            {job && (
              <div aria-live="polite">
                <h3>{job.role[lang]}, {job.company}</h3>
                <ul>{job.tasks.map((x) => <li key={x.es}>{x[lang]}</li>)}</ul>
                <p>{job.areas.map((id) => <span key={id} className={`chip ${id}`}>{areaName(id)}</span>)}</p>
              </div>
            )}
          </div>
        </section>

        <section id="proyectos">
          <h2>{ui.projects[lang]}</h2>
          <div className="filters" role="group" aria-label={ui.filter[lang]}>
            <button aria-pressed={!filter} onClick={() => setFilter(null)}>{ui.all[lang]}</button>
            {techs.map((x) => <button key={x} aria-pressed={filter === x} onClick={() => setFilter(x)}>{x}</button>)}
          </div>
          <div className="grid">
            {shown.map((p) => (
              <article key={p.id} className="panel">
                <h3>{p.title[lang]}</h3>
                <ol className="flow" aria-label={ui.architecture[lang]}>
                  {p.flow.map((step) => <li key={step.es}>{step[lang]}</li>)}
                </ol>
                <p><strong>{ui.problem[lang]}:</strong> {p.problem[lang]}</p>
                <p><strong>{ui.solution[lang]}:</strong> {p.solution[lang]}</p>
                <p className="tags">{p.tech.join(', ')}</p>
                <p><Link href={p.code}>{ui.code[lang]}</Link></p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <h2>{ui.contact[lang]}</h2>
        <p className="filters">
          <Link href={`mailto:${profile.email}`}>Email</Link>
          <Link href={profile.linkedin}>LinkedIn</Link>
          <Link href={profile.github}>GitHub</Link>
        </p>
      </footer>
    </>
  );
}
