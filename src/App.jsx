import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { appById, appByPath, desktopApps, titleFor } from './apps.jsx';
import { Desktop } from './desktop.js';
import Wallpaper from './components/Wallpaper.jsx';
import Window from './components/Window.jsx';
import Taskbar from './components/Taskbar.jsx';


const TIMES = ['day', 'sunset', 'night'];
const timeNow = () => {
  const h = new Date().getHours();
  return h >= 7 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'sunset' : h >= 5 && h < 7 ? 'sunset' : 'night';
};
const isPhone = () => window.matchMedia('(max-width: 760px)').matches;

// The list is ordered back to front: the last window is on top.
function reducer(list, action) {
  const without = list.filter((w) => w.id !== action.id);
  const found = list.find((w) => w.id === action.id);
  switch (action.type) {
    case 'open': return [...without, found ?? { id: action.id, ...action.place }];
    case 'close': return without;
    case 'move': return list.map((w) => (w.id === action.id ? { ...w, x: action.x, y: action.y } : w));
    case 'grow': return list.map((w) => (w.id === action.id ? { ...w, big: !w.big } : w));
    case 'home': return [];
    default: return list;
  }
}

function placeFor(id, count) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const width = Math.min(appById[id].width, W - 140);
  const fixed = { games: [W * 0.32, 36], notes: [W - 420, 28] }[id];
  const [x, y] = fixed ?? [W * 0.24 + (count % 5) * 44, 40 + (count % 5) * 30];
  return { x: Math.round(Math.max(116, Math.min(x, W - width - 16))), y: Math.round(Math.min(y, H * 0.3)) };
}

function firstWindows() {
  const app = appByPath(window.location.pathname);
  const ids = app ? [app.id] : isPhone() ? [] : window.innerWidth > 1080 ? ['notes', 'games'] : ['games'];
  return ids.map((id, i) => ({ id, ...placeFor(id, i) }));
}

export default function App() {
  const [windows, dispatch] = useReducer(reducer, null, firstWindows);
  const [time, setTime] = useState(timeNow);
  const [toast, setToast] = useState('');
  const top = windows.at(-1)?.id;
  const latest = useRef(windows);
  latest.current = windows;

  const open = useCallback((id) => {
    const app = appById[id];
    if (window.location.pathname !== app.path) window.history.pushState(null, '', app.path);
    dispatch({ type: 'open', id, place: placeFor(id, latest.current.length) });
  }, []);

  const close = useCallback((id) => {
    const next = latest.current.filter((w) => w.id !== id).at(-1);
    window.history.replaceState(null, '', next ? appById[next.id].path : '/');
    dispatch({ type: 'close', id });
  }, []);

  const home = useCallback(() => {
    window.history.pushState(null, '', '/');
    dispatch({ type: 'home' });
  }, []);

  useEffect(() => {
    const back = () => {
      const app = appByPath(window.location.pathname);
      if (app) dispatch({ type: 'open', id: app.id, place: placeFor(app.id, latest.current.length) });
      else if (isPhone()) dispatch({ type: 'home' });
    };
    const key = (e) => {
      const id = latest.current.at(-1)?.id;
      if (e.key === 'Escape' && id && !document.querySelector('dialog[open]')) close(id);
    };
    window.addEventListener('popstate', back);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('popstate', back);
      window.removeEventListener('keydown', key);
    };
  }, [close]);

  useEffect(() => { document.title = titleFor(appById[top]); }, [top]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const value = { windows, top, open, close, home, dispatch, setToast, time, nextTime: () => setTime(TIMES[(TIMES.indexOf(time) + 1) % 3]) };

  return (
    <Desktop.Provider value={value}>
      <div className={`desktop ${time}`}>
        <Wallpaper />
        <header className="hello">
          <h1>Orhun Yeğenağa</h1>
          <p>Game Product Manager, Istanbul</p>
        </header>
        <nav className="icons" aria-label="Desktop">
          {desktopApps.map((a) => (
            <a key={a.id} href={a.path} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); open(a.id); }}>
              {a.icon}
              <span>{a.name}</span>
            </a>
          ))}
        </nav>
        <main>
          {/* Stable DOM order keeps scroll positions and videos when windows change places */}
          {[...windows].sort((a, b) => a.id.localeCompare(b.id)).map((w) => (
            <Window key={w.id} win={w} z={10 + windows.indexOf(w)} active={w.id === top} />
          ))}
        </main>
        <Taskbar />
        <div className={`toast ${toast ? 'on' : ''}`} role="status">{toast}</div>
      </div>
    </Desktop.Provider>
  );
}
