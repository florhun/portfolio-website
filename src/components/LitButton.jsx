import { useEffect, useState } from 'react';

const KEY = 'lit-button-best';
const saved = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; } };
const nextLight = (now) => { let n; do n = Math.floor(Math.random() * 9); while (n === now); return n; };

export default function LitButton() {
  const [light, setLight] = useState(4);
  const [hits, setHits] = useState(0);
  const [left, setLeft] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(saved);
  const playing = left > 0;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => { if (left === 1) setDone(true); setLeft(left - 1); }, 1000);
    return () => clearTimeout(t);
  }, [left, playing]);

  useEffect(() => {
    if (!done || hits <= best) return;
    setBest(hits);
    try { localStorage.setItem(KEY, hits); } catch { /* private window */ }
  }, [done, hits, best]);

  const hit = (i) => { if (playing && i === light) { setHits(hits + 1); setLight(nextLight(light)); } };
  const start = () => { setHits(0); setDone(false); setLeft(20); setLight(nextLight(light)); };

  return (
    <div className="lit">
      <p>In 2018 a classmate and I built this with Arduino and real buttons. Hit the light, 20 seconds.</p>
      <div className="board">
        {Array.from({ length: 9 }, (_, i) => (
          <button key={i} className={i === light ? 'on' : ''} aria-label={i === light ? 'Lit button' : 'Button'} onPointerDown={() => hit(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && hit(i)} />
        ))}
      </div>
      <div className="score">
        <span role="status">{playing ? `${hits} hits, ${left}s` : done ? `Time! ${hits} hits` : 'Ready?'}<small>Best: {best}</small></span>
        <button onClick={start}>{playing || done ? 'Restart' : 'Start'}</button>
      </div>
    </div>
  );
}
