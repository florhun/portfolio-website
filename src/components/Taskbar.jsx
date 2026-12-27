import { useEffect, useState } from 'react';
import { appById, desktopApps } from '../apps.jsx';
import { useDesktop } from '../desktop.js';
import { profile } from '../data/profile.js';

const clock = () => {
  const d = new Date();
  return [d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', ''), d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })];
};

export default function Taskbar() {
  const { windows, top, open, home, time, nextTime } = useDesktop();
  const [now, setNow] = useState(clock);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(clock()), 5000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!menu) return undefined;
    const off = (e) => { if (!e.target.closest?.('.start, .menu')) setMenu(false); };
    window.addEventListener('pointerdown', off);
    return () => window.removeEventListener('pointerdown', off);
  }, [menu]);

  const list = [...windows].sort((a, b) => a.id.localeCompare(b.id));
  return (
    <footer className="taskbar">
      {menu && (
        <div className="menu">
          {desktopApps.map((a) => <button key={a.id} onClick={() => { setMenu(false); open(a.id); }}>{a.icon}{a.name}</button>)}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button onClick={() => { setMenu(false); home(); }}>Close all windows</button>
        </div>
      )}
      <button className="start" aria-expanded={menu} onClick={() => setMenu(!menu)}>OrhunOS</button>
      <div className="tasks">
        {list.map((w) => <button key={w.id} aria-pressed={w.id === top} onClick={() => open(w.id)}>{appById[w.id].name}</button>)}
      </div>
      <button className="home" onClick={home}>Home</button>
      <button className="sky" onClick={nextTime} aria-label={`Sky: ${time}. Change it`} title="Change the sky">
        <svg viewBox="0 0 24 24" aria-hidden="true">{time === 'night' ? <path d="M19 15A8 8 0 019 5a8 8 0 1010 10z" fill="#ffe9a8" /> : <circle cx="12" cy="12" r="6" fill={{ dawn: '#ffc9a3', day: '#ffd84a', sunset: '#ff9ec4' }[time]} />}</svg>
      </button>
      <time><span>{now[0]}</span> <b>{now[1]}</b></time>
    </footer>
  );
}
