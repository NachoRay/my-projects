import { useEffect, useState } from 'react';
import { demo, ui, type Lang } from './data';

const STEP_MS = 2500;

export function Journey({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = demo.steps.length - 1;
  const step = demo.steps[current]!;

  useEffect(() => {
    if (!playing) return;
    if (current === last) return setPlaying(false);
    const id = setTimeout(() => setCurrent(current + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, current, last]);

  const play = () => {
    if (!playing && current === last) setCurrent(0);
    setPlaying(!playing);
  };

  return (
    <div className="journey">
      <p className="badge">{ui.example[lang]}</p>
      <h2>{demo.title[lang]}</h2>
      <p className="muted">{demo.summary[lang]}</p>
      <button className="play" onClick={play}>{playing ? ui.pause[lang] : ui.play[lang]}</button>
      <ol className="steps">
        {demo.steps.map((s, i) => (
          <li key={s.tech} className={i <= current ? 'done' : ''}>
            <button aria-current={i === current ? 'step' : undefined} onClick={() => { setCurrent(i); setPlaying(false); }}>
              <span className="num" aria-hidden="true">{i + 1}</span>
              <strong>{s.name[lang]}</strong>
              <span className="tags">{s.tech}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="step" aria-live="polite">
        <div>
          <p className="where">{step.name[lang]} · {step.tech}</p>
          <h3>{current + 1}/{demo.steps.length} · {step.title[lang]}</h3>
          <p>{step.detail[lang]}</p>
        </div>
        <pre><code>{step.code}</code></pre>
      </div>
    </div>
  );
}
