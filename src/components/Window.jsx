import { useEffect, useRef } from 'react';
import { appById } from '../apps.jsx';
import { useDesktop } from '../desktop.js';

export default function Window({ win, z, active }) {
  const { open, close, dispatch } = useDesktop();
  const { name, width, Body } = appById[win.id];
  const box = useRef(null);
  const grab = useRef(null);

  useEffect(() => { if (active && !box.current.contains(document.activeElement)) box.current.focus({ preventScroll: true }); }, [active]);

  const down = (e) => {
    if (e.target.closest('button') || win.big || window.innerWidth <= 760) return;
    grab.current = [e.clientX - win.x, e.clientY - win.y];
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!grab.current) return;
    const x = Math.max(100 - width, Math.min(window.innerWidth - 90, e.clientX - grab.current[0]));
    const y = Math.max(0, Math.min(window.innerHeight - 110, e.clientY - grab.current[1]));
    dispatch({ type: 'move', id: win.id, x, y });
  };
  const up = () => { grab.current = null; };

  return (
    <section
      ref={box}
      className={`window ${active ? 'active' : ''} ${win.big ? 'big' : ''}`}
      style={{ '--x': `${win.x}px`, '--y': `${win.y}px`, '--w': `${width}px`, zIndex: z }}
      role="dialog"
      aria-label={name}
      tabIndex={-1}
      onPointerDownCapture={() => { if (!active) open(win.id); }}
    >
      <div className="bar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDoubleClick={() => dispatch({ type: 'grow', id: win.id })}>
        <h2>{name}</h2>
        <button className="grow" aria-label={win.big ? 'Make smaller' : 'Make bigger'} onClick={() => dispatch({ type: 'grow', id: win.id })}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h10v10H3z" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
        </button>
        <button className="close" aria-label={`Close ${name}`} onClick={() => close(win.id)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" /></svg>
        </button>
      </div>
      <div className="body"><Body /></div>
    </section>
  );
}
