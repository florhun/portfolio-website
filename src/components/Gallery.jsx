import { useEffect, useRef, useState } from 'react';

const Arrow = ({ back }) => <svg viewBox="0 0 16 16" aria-hidden="true"><path d={back ? 'M10.5 2.5L5 8l5.5 5.5' : 'M5.5 2.5L11 8l-5.5 5.5'} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>;

// Keeps its place while the picture loads, then fades in together with its frame.
function Shot({ src, ratio }) {
  const [ready, setReady] = useState(false);
  return <img ref={(el) => { if (el?.complete && el.naturalWidth) setReady(true); }} className={ready ? 'ready' : ''} style={{ aspectRatio: ratio }} src={src} alt="" draggable="false" onLoad={() => setReady(true)} />;
}

// Slides on its own in an endless loop. It waits while the visitor points at it, touches it or uses the arrows.
export default function Gallery({ images, title, ratio = 9 / 16 }) {
  const strip = useRef(null);
  const dialog = useRef(null);
  const wait = useRef(0);
  const hover = useRef(false);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [big, setBig] = useState(null);

  useEffect(() => {
    if (paused || big !== null) return undefined;
    const el = strip.current;
    let x = el.scrollLeft;
    let last = 0;
    let raf = requestAnimationFrame(function step(t) {
      const loop = el.children[images.length].offsetLeft - el.children[0].offsetLeft;
      if (hover.current || Date.now() < wait.current || !last) x = el.scrollLeft;
      else { x += Math.min(50, t - last) * 0.035; if (x >= loop) x -= loop; el.scrollLeft = x; }
      last = t;
      raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [paused, big, images.length]);

  useEffect(() => {
    if (big !== null && !dialog.current.open) dialog.current.showModal();
  }, [big]);

  const hold = (ms = 4000) => { wait.current = Date.now() + ms; };
  const go = (dir) => {
    hold();
    const el = strip.current;
    const loop = el.children[images.length].offsetLeft - el.children[0].offsetLeft;
    if (dir < 0 && el.scrollLeft < 40) el.scrollLeft += loop;
    if (dir > 0 && el.scrollLeft >= loop) el.scrollLeft -= loop;
    el.scrollBy({ left: dir * (el.children[0].offsetWidth + 10), behavior: 'smooth' });
  };
  const turn = (dir) => setBig((i) => (i + dir + images.length) % images.length);

  return (
    <div className="gallery" role="group" aria-label={`${title} screenshots`}>
      <div
        className="strip"
        ref={strip}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') hover.current = true; }}
        onPointerLeave={() => { hover.current = false; }}
        onTouchStart={() => hold(6000)}
        onTouchEnd={() => hold()}
        onWheel={() => hold()}
        onFocus={() => hold()}
      >
        {[...images, ...images, ...images].map((src, i) => (
          <button key={i} tabIndex={i < images.length ? 0 : -1} aria-hidden={i >= images.length} aria-label={`Enlarge screenshot ${(i % images.length) + 1}`} onClick={() => setBig(i % images.length)}>
            <Shot src={src} ratio={ratio} />
          </button>
        ))}
      </div>
      <div className="controls">
        <button aria-label="Previous screenshot" onClick={() => go(-1)}><Arrow back /></button>
        <button aria-label={paused ? 'Start sliding' : 'Stop sliding'} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={paused ? 'M4 2l9 6-9 6z' : 'M3 2h3.5v12H3zM9.5 2H13v12H9.5z'} fill="currentColor" /></svg>
        </button>
        <button aria-label="Next screenshot" onClick={() => go(1)}><Arrow /></button>
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label={`${title} screenshot`}
        onClose={() => setBig(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); }}
      >
        {big !== null && (
          <>
            <img src={images[big]} alt={`${title} screenshot ${big + 1} of ${images.length}`} />
            <div className="controls">
              <button aria-label="Previous screenshot" onClick={() => turn(-1)}><Arrow back /></button>
              <button aria-label="Close" onClick={() => dialog.current.close()}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" /></svg></button>
              <button aria-label="Next screenshot" onClick={() => turn(1)}><Arrow /></button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
