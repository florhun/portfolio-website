import { useEffect, useRef, useState } from 'react';

// Hour each part of the day is shown at when the visitor changes the sky by hand.
export const PRESETS = { dawn: 7, day: 12.5, sunset: 18.6, night: 23 };
const ORDER = ['dawn', 'day', 'sunset', 'night'];
export const phaseAt = (h) => (h >= 5.5 && h < 8 ? 'dawn' : h >= 8 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'sunset' : 'night');
export const nextPhase = (p) => ORDER[(ORDER.indexOf(p) + 1) % 4];

export const realHour = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The sun rises at 6 on the left and sets at 20 on the right. The moon takes the other half of the day.
const arc = (t, from, to, top) => [from + (to - from) * t, 545 - Math.sin(Math.PI * t) * top + (t < 0 || t > 1 ? 150 : 0)];
export function bodies(hour) {
  const h = ((hour % 24) + 24) % 24;
  const sun = (h - 6) / 14;
  const moon = (h < 12 ? h + 4 : h - 20) / 10;
  const place = (t, from, to, top) => arc(Math.max(-0.12, Math.min(1.12, t)), from, to, top);
  return { sun: place(sun, 180, 850, 430), moon: place(moon, 330, 1010, 440) };
}

// Moves the hour smoothly, always forward, and reports it on every frame.
export function useSky(onFrame) {
  const hour = useRef(calm() ? realHour() : realHour() - 2.5);
  const frame = useRef(0);
  const manual = useRef(false);
  const [phase, setPhase] = useState(() => phaseAt(((hour.current % 24) + 24) % 24));

  const travel = (target, ms) => {
    cancelAnimationFrame(frame.current);
    const from = ((hour.current % 24) + 24) % 24;
    const way = (((target - from) % 24) + 24) % 24;
    const start = performance.now();
    const step = (now) => {
      const p = calm() ? 1 : Math.min(1, (now - start) / ms);
      hour.current = from + way * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
      onFrame(hour.current);
      setPhase(phaseAt(hour.current % 24));
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    step(start);
  };

  useEffect(() => {
    travel(realHour(), 3200);
    const t = setInterval(() => { if (!manual.current) travel(realHour(), 1000); }, 60000);
    return () => { clearInterval(t); cancelAnimationFrame(frame.current); };
  }, []);

  return [phase, () => { manual.current = true; travel(PRESETS[nextPhase(phase)], 3200); }];
}
