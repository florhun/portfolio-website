import { useEffect, useRef, useState } from 'react';
import { WAIT, lastMine, visitCat } from '../cat.js';

const FOODS = { fish: ['Fish', '#7fb2d6'], chicken: ['Chicken', '#e8b27a'], kibble: ['Kibble', '#a5673f'] };
const HOUR = 3600000;

function ago(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} minute${m > 1 ? 's' : ''} ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d > 1 ? 's' : ''} ago`;
}
const count = (n, one, many) => `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
const moodOf = (since) => (since < HOUR ? 'happy' : since < 12 * HOUR ? 'fine' : since < 36 * HOUR ? 'hungry' : 'grumpy');
const LINES = { happy: 'Purring. Life is good.', fine: 'Watching the ferries.', hungry: 'Is that a fish in your pocket?', grumpy: 'We are not speaking.', new: 'Nobody has fed me yet. Rude.' };

function Drawing({ mood, eating, food }) {
  const eyes = eating || mood === 'happy' ? 'M118 92q8-9 16 0M166 92q8-9 16 0' : null;
  return (
    <svg viewBox="0 0 300 230" aria-hidden="true">
      <path style={{ fill: 'var(--sky-b)' }} d="M0 0h300v230H0z" /><path style={{ fill: 'var(--hill)' }} d="M0 98q60-34 130-16t170-14v60H0z" /><path style={{ fill: 'var(--sea-a)' }} d="M0 120h300v60H0z" />
      <path fill="#fff" opacity=".35" d="M20 140h50v3H20zM226 134h46v3h-46zM40 158h30v3H40z" />
      <path fill="#a8744d" d="M0 170h300v60H0z" /><path fill="#8d5d3b" d="M0 170h300v5H0zM0 198h300v3H0zM74 175h3v23h-3zM214 175h3v23h-3zM140 201h3v29h-3zM262 201h3v29h-3z" />
      <path className="cat-tail" d="M196 184q52 4 46-38-3-17-14-12" fill="none" stroke="#e58a35" strokeWidth="15" strokeLinecap="round" />
      <path fill="#f29a44" d="M98 196q-6-70 52-72 58 2 52 72-52 9-104 0z" /><path fill="#fff4e2" d="M126 196q-3-44 24-46 27 2 24 46-24 4-48 0z" /><path stroke="#d9772a" strokeWidth="6" strokeLinecap="round" d="M106 158l12 3M103 173l13 2M194 158l-12 3M197 173l-13 2" />
      <path fill="#fff4e2" d="M112 190q14-8 28 0 3 11-14 11t-14-11zM160 190q14-8 28 0 3 11-14 11t-14-11z" />
      <g className={eating ? 'cat-head eating' : 'cat-head'}>
        <path fill="#f29a44" d="M98 72l2-42 30 20h40l30-20 2 42q8 56-52 56T98 72z" /><path fill="#f7bfa0" d="M106 58l1-16 13 10zM194 58l-1-16-13 10z" />
        <path stroke="#d9772a" strokeWidth="6" strokeLinecap="round" d="M150 52v14M137 54l2 10M163 54l-2 10M102 88l12 2M102 101l12-1M198 88l-12 2M198 101l-12-1" />
        <ellipse cx="150" cy="110" rx="24" ry="16" fill="#fff4e2" /><path fill="#d9646a" d="M144 100h12l-6 7z" />
        {eyes ? <path d={eyes} fill="none" stroke="#332d55" strokeWidth="4" strokeLinecap="round" /> : (
          <g className="cat-eyes"><ellipse cx="126" cy="89" rx="8" ry={mood === 'grumpy' ? 5 : 9} fill="#332d55" /><ellipse cx="174" cy="89" rx="8" ry={mood === 'grumpy' ? 5 : 9} fill="#332d55" /><circle cx="129" cy="86" r="2.6" fill="#fff" /><circle cx="177" cy="86" r="2.6" fill="#fff" /></g>
        )}
        {mood === 'grumpy' && !eating && <path d="M114 76l20 7M186 76l-20 7" stroke="#332d55" strokeWidth="4" strokeLinecap="round" />}
        <path d={mood === 'grumpy' && !eating ? 'M142 118q8-7 16 0' : mood === 'hungry' && !eating ? 'M145 112q5 12 10 0z' : 'M150 107v3q-6 8-12 2M150 110q6 8 12 2'} fill={mood === 'hungry' && !eating ? '#9c3a46' : 'none'} stroke="#332d55" strokeWidth="2.6" strokeLinecap="round" />
        <path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M120 108l-26-4M120 113l-25 5M180 108l26-4M180 113l25 5" />
      </g>
      {food && <path fill={FOODS[food][1]} d="M120 206q30-20 60 0z" />}
      <path fill="#4f8fe0" d="M112 205h76l-9 20h-58z" /><path fill="#3a74bf" d="M112 205h76l-2 5h-72z" />
    </svg>
  );
}

export default function Cat() {
  const [state, setState] = useState(null);
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);
  const [now, setNow] = useState(Date.now);
  const [eating, setEating] = useState(false);
  const [hearts, setHearts] = useState([]);
  const cat = useRef(null);
  const seen = useRef(null);

  useEffect(() => {
    let gone = false;
    setFailed(false);
    visitCat({
      onChange: (s) => { if (!gone) { setNow(Date.now()); setState(s); } },
      onPet: () => setHearts((h) => [...h.slice(-7), { id: Math.random(), x: 28 + Math.random() * 44 }]),
    }).then((c) => { if (gone) c.leave(); else cat.current = c; }, () => { if (!gone) setFailed(true); });
    return () => { gone = true; cat.current?.leave(); cat.current = null; };
  }, [tries]);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(t); }, []);

  // Everyone watching sees the cat eat, whoever fed it.
  useEffect(() => {
    if (!state) return undefined;
    const before = seen.current;
    seen.current = state.meals;
    if (before === null || state.meals <= before) return undefined;
    setEating(true);
    return undefined;
  }, [state]);
  useEffect(() => {
    if (!eating) return undefined;
    const t = setTimeout(() => setEating(false), 3200);
    return () => clearTimeout(t);
  }, [eating]);

  if (failed || (state && !state.online)) {
    return <div className="cat-text"><p>Simit is out for a walk. The shared bowl could not be reached.</p><div className="links"><button onClick={() => { setState(null); setTries(tries + 1); }}>Try again</button></div></div>;
  }

  const since = state?.lastAt ? Math.max(0, now - state.lastAt) : Infinity;
  const mood = state?.lastAt ? moodOf(since) : 'hungry';
  const food = FOODS[state?.lastFood] ? state.lastFood : null;
  const left = WAIT - (now - lastMine());
  const full = left > 0;
  const feed = (f) => { cat.current?.feed(f); setNow(Date.now()); };

  return (
    <div className="cat">
      <button className="cat-scene" aria-label="Pet the cat" disabled={!state} onClick={() => cat.current?.pet()}>
        <Drawing mood={mood} eating={eating} food={eating || since < 12 * HOUR ? food : null} />
        {hearts.map((h) => <svg key={h.id} className="heart" style={{ left: `${h.x}%` }} viewBox="0 0 24 22" onAnimationEnd={() => setHearts((all) => all.filter((x) => x.id !== h.id))}><path fill="#ef5a7a" d="M12 21Q-3 10 2 4t10 1q5-7 10-1t-10 17z" /></svg>)}
      </button>
      <p className="cat-line">{!state ? 'Calling the cat…' : eating ? 'Om nom nom.' : LINES[state.lastAt ? mood : 'new']}</p>
      <dl className="cat-facts" aria-live="polite">
        <div><dt>Last fed</dt><dd>{state?.lastAt ? ago(since) : '…'}{state?.lastAt && food ? <span>{FOODS[food][0].toLowerCase()}</span> : null}</dd></div>
        <div><dt>Fed so far by</dt><dd>{state ? count(state.people, 'person', 'people') : '…'}<span>{state ? count(state.meals, 'meal', 'meals') : ''}</span></dd></div>
      </dl>
      <div className="links">
        {Object.entries(FOODS).map(([id, [name]]) => <button key={id} disabled={!state || full} onClick={() => feed(id)}>{name}</button>)}
      </div>
      <p className="cat-note">{full && state ? `Thank you! You can feed Simit again in ${Math.ceil(left / 60000)} min. Petting is always free.` : 'Everyone who visits shares this one cat. Click the cat to pet it.'}{state?.here > 1 ? ` ${state.here} people are here now.` : ''}</p>
    </div>
  );
}
