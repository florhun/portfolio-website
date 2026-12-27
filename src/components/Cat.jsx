import { useEffect, useRef, useState } from 'react';
import { EATING, bellyAt, visitCat } from '../cat.js';

const FOODS = { fish: ['Fish', '#7fb2d6'], chicken: ['Chicken', '#e0a566'], kibble: ['Kibble', '#a5673f'] };
const HOUR = 3600000;
const SIZE = 128;

const plural = (n, one, many) => `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
function ago(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${plural(m, 'minute', 'minutes')} ago`;
  if (m < 1440) return `${plural(Math.floor(m / 60), 'hour', 'hours')} ago`;
  return `${plural(Math.floor(m / 1440), 'day', 'days')} ago`;
}

const FoodIcon = ({ food }) => (
  <svg viewBox="0 0 40 28" aria-hidden="true">
    {food === 'fish' && <><path fill="#7fb2d6" d="M4 14Q14 3 27 12l8-7v18l-8-7Q14 25 4 14z" /><circle cx="11" cy="12.5" r="1.8" fill="#332d55" /></>}
    {food === 'chicken' && <><path stroke="#fff4e2" strokeWidth="5" strokeLinecap="round" d="M23 17l10 6" /><circle cx="35" cy="22" r="3" fill="#fff4e2" /><path fill="#c97f3d" d="M4 12Q6 2 17 4t10 12q-6 9-15 7T4 12z" /></>}
    {food === 'kibble' && <path fill="#a5673f" d="M8 9a5 5 0 1010 0 5 5 0 10-10 0zM21 7a5 5 0 1010 0 5 5 0 10-10 0zM14 19a5 5 0 1010 0 5 5 0 10-10 0zM27 18a4 4 0 108 0 4 4 0 10-8 0zM4 20a4 4 0 108 0 4 4 0 10-8 0z" />}
  </svg>
);

// Side view, facing right. The body grows with every meal.
function Drawing({ belly, pose, cross }) {
  const down = pose === 'nap';
  const wide = 38 + belly * (down ? 3.6 : 2.8);
  const tall = 19 + belly * 3.3;
  const y = down ? 104 - tall : 82 + belly * 2 - tall;
  const top = y + 4;
  const leg = (x, dark, n) => <path key={n} className={`leg leg-${n}`} style={{ transformOrigin: `${x}px ${top}px` }} d={`M${x} ${top}V99`} stroke={dark ? '#d9813a' : '#f29a44'} strokeWidth="11" strokeLinecap="round" />;
  return (
    <svg viewBox="0 0 170 110" aria-hidden="true">
      <ellipse cx="82" cy="105" rx={wide + 22} ry="4" fill="#1a0f3a" opacity=".25" />
      <path className="tail" d={down ? 'M46 98Q14 104 14 90' : `M${74 - wide} ${y}Q18 ${y - 8} 20 26q1-10 9-8`} fill="none" stroke="#e58a35" strokeWidth="10" strokeLinecap="round" />
      {!down && [leg(54, true, 1), leg(98, true, 2)]}
      <ellipse className="belly" cx="76" cy={y} rx={wide} ry={tall} fill="#f29a44" />
      <ellipse className="belly" cx="78" cy={y + tall * 0.52} rx={wide * 0.68} ry={tall * 0.42} fill="#fff4e2" />
      <path stroke="#d9772a" strokeWidth="5" strokeLinecap="round" d={`M62 ${y - tall + 4}l-2 9M76 ${y - tall + 3}v10M90 ${y - tall + 4}l2 9`} />
      {!down && [leg(62, false, 3), leg(106, false, 4)]}
      {down && <path fill="#fff4e2" d="M104 104q-2-10 10-10t12 10z" />}
      <g transform={down ? 'translate(4 40)' : 'translate(0 0)'}>
        <g className="head">
          <path fill="#f29a44" d="M100 34l2-25 16 11h12l16-11 2 25q5 34-24 34T100 34z" /><path fill="#f7bfa0" d="M105 24l1-8 7 6zM143 24l-1-8-7 6z" />
          <path stroke="#d9772a" strokeWidth="4" strokeLinecap="round" d="M124 22v8M116 23l1 6M132 23l-1 6" />
          <ellipse cx="127" cy="55" rx="14" ry="9" fill="#fff4e2" /><path fill="#d9646a" d="M123 49h8l-4 5z" />
          {pose === 'nap' || pose === 'eat' || pose === 'purr' ? <path d={pose === 'nap' ? 'M108 43q5 4 10 0M134 43q5 4 10 0' : 'M108 45q5-6 10 0M134 45q5-6 10 0'} fill="none" stroke="#332d55" strokeWidth="3" strokeLinecap="round" />
            : <g className="blink"><ellipse cx="113" cy="43" rx="4.5" ry="5.5" fill="#332d55" /><ellipse cx="139" cy="43" rx="4.5" ry="5.5" fill="#332d55" /><circle cx="115" cy="41" r="1.6" fill="#fff" /><circle cx="141" cy="41" r="1.6" fill="#fff" /></g>}
          {cross && pose !== 'nap' && pose !== 'eat' && <path d="M106 35l11 4M146 35l-11 4" stroke="#332d55" strokeWidth="3" strokeLinecap="round" />}
          <path d="M127 54q-4 5-8 1M127 54q4 5 8 1" fill="none" stroke="#332d55" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export default function Cat() {
  const [state, setState] = useState(null);
  const [status, setStatus] = useState('waiting');
  const [now, setNow] = useState(Date.now);
  const [eating, setEating] = useState(null);
  const [menu, setMenu] = useState(false);
  const [walking, setWalking] = useState(false);
  const [left, setLeft] = useState(false);
  const [hearts, setHearts] = useState([]);
  const box = useRef(null);
  const cat = useRef(null);
  const seen = useRef(null);
  const still = useRef(false);

  const pop = () => setHearts((h) => [...h.slice(-7), { id: Math.random(), x: 40 + Math.random() * 40 }]);

  // The shared bowl is contacted a moment after the page is ready, so it never slows the first view down.
  const call = () => {
    if (cat.current || status === 'calling') return;
    setStatus('calling');
    visitCat({ onChange: (s) => { setNow(Date.now()); setState(s); setStatus(s.online ? 'here' : 'away'); }, onPet: pop })
      .then((c) => { cat.current = c; }, () => setStatus('away'));
  };
  useEffect(() => {
    const t = setTimeout(call, 2500);
    return () => { clearTimeout(t); cat.current?.leave(); cat.current = null; };
  }, []);

  // Everyone sees the cat eat, whoever fed it.
  useEffect(() => {
    if (!state) return undefined;
    const before = seen.current;
    seen.current = state.meals;
    if (before === null || state.meals <= before) return undefined;
    setEating({ food: FOODS[state.lastFood] ? state.lastFood : 'fish', key: state.meals });
    return undefined;
  }, [state]);
  useEffect(() => {
    if (!eating) return undefined;
    const t = setTimeout(() => { setEating(null); setNow(Date.now()); }, EATING);
    return () => clearTimeout(t);
  }, [eating]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 5000); return () => clearInterval(t); }, []);

  const since = state?.lastAt ? Math.max(0, now - state.lastAt) : 0;
  const belly = state ? bellyAt(state, now) : 0;
  const nap = !eating && belly > 5 ? Math.max(0, state.napUntil - now) : 0;
  const ready = status === 'here' && !eating && nap === 0;
  still.current = menu || !!eating || nap > 0;

  // Strolls along the taskbar, rests, and picks a new spot.
  useEffect(() => {
    const el = box.current;
    const room = () => Math.max(0, window.innerWidth - SIZE - 8);
    let x = Math.min(room(), window.innerWidth > 760 ? window.innerWidth * 0.3 : window.innerWidth * 0.35);
    let target = x;
    let rest = 1500;
    let last = 0;
    let raf = 0;
    const put = () => {
      el.style.setProperty('--at', `${x}px`);
      const half = Math.min(128, window.innerWidth / 2 - 8);
      const middle = x + SIZE / 2;
      el.style.setProperty('--nudge', `${Math.max(half + 8, Math.min(window.innerWidth - half - 8, middle)) - middle}px`);
    };
    put();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const step = (t) => {
      const dt = Math.min(60, t - (last || t));
      last = t;
      if (still.current) { setWalking(false); target = x; rest = 1800; }
      else if (Math.abs(target - x) > 2) { x += Math.sign(target - x) * dt * 0.045; setWalking(true); put(); }
      else if (rest > 0) { rest -= dt; setWalking(false); }
      else { target = Math.random() * room(); rest = 2000 + Math.random() * 5000; setLeft(target < x); }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const resize = () => { x = Math.min(x, room()); target = x; put(); };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  useEffect(() => {
    if (!menu) return undefined;
    const off = (e) => { if (!box.current?.contains(e.target)) setMenu(false); };
    window.addEventListener('pointerdown', off);
    return () => window.removeEventListener('pointerdown', off);
  }, [menu]);

  const pose = nap ? 'nap' : eating ? 'eat' : hearts.length ? 'purr' : walking ? 'walk' : 'stand';
  const show = () => { setMenu(true); if (status === 'away') call(); };
  const pet = () => { if (cat.current) cat.current.pet(); else pop(); };
  const line = status === 'away' ? 'The shared bowl is out of reach.' : !state ? 'Calling the cat…' : nap ? `Too full. Napping for ${nap > 60000 ? `${Math.ceil(nap / 60000)} min` : `${Math.max(1, Math.ceil(nap / 1000))} s`}.` : eating ? 'Om nom nom.' : belly > 3 ? 'Getting rather round.' : !state.lastAt ? 'Nobody has fed me yet. Rude.' : since > 36 * HOUR ? 'We are not speaking. Unless…' : since > 6 * HOUR ? 'I could eat.' : 'What is on the menu?';

  return (
    <div
      ref={box}
      className={`simit ${pose} ${left ? 'to-left' : ''} ${menu || eating ? 'up' : ''}`}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') show(); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setMenu(false); }}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) show(); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && menu) { e.stopPropagation(); setMenu(false); } }}
    >
      {menu && (
        <div className="bowl-menu" role="group" aria-label="Feed Simit">
          <strong>{line}</strong>
          <div className="foods">
            {Object.entries(FOODS).map(([id, [name]]) => <button key={id} aria-disabled={!ready} onClick={() => { if (ready) cat.current.feed(id); }}><FoodIcon food={id} />{name}</button>)}
          </div>
          {state && status === 'here' && <p>{state.lastAt ? <>Last fed <b>{ago(since)}</b><br />Fed by <b>{plural(state.people, 'person', 'people')}</b>, {plural(state.meals, 'meal', 'meals')}</> : 'You could be the first.'}</p>}
        </div>
      )}
      <button className="pet" aria-label="Simit the cat. Pet or feed" onPointerDown={(e) => { if (e.pointerType !== 'mouse') show(); }} onClick={pet}>
        <span className="turn"><Drawing belly={belly} pose={pose} cross={!!state?.lastAt && since > 36 * HOUR} /></span>
        {nap > 0 && <span className="zzz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>}
      </button>
      {eating && (
        <svg key={eating.key} className="dish" viewBox="0 0 60 34" aria-hidden="true">
          <path className="meal" fill={FOODS[eating.food][1]} d="M10 16Q30-4 50 16z" /><path fill="#4f8fe0" d="M3 14h54l-7 19H10z" /><path fill="#3a74bf" d="M3 14h54l-2 5H5z" />
        </svg>
      )}
      {hearts.map((h) => <svg key={h.id} className="heart" style={{ left: `${h.x}%` }} viewBox="0 0 24 22" aria-hidden="true" onAnimationEnd={() => setHearts((all) => all.filter((q) => q.id !== h.id))}><path fill="#ef5a7a" d="M12 21Q-3 10 2 4t10 1q5-7 10-1t-10 17z" /></svg>)}
    </div>
  );
}
