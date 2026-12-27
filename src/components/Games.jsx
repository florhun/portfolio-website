import { useState } from 'react';
import { contentData } from '../data/contentData.js';
import { useDesktop } from '../desktop.js';
import { GameIcon } from './Icons.jsx';

const FILTERS = ['All', 'Mobile', 'PC', 'Physical'];

// Starts loading a game's screenshots as soon as the visitor points at it.
const preload = (game) => game.images?.forEach((src) => { new Image().src = src; });

export default function Games() {
  const { open } = useDesktop();
  const [filter, setFilter] = useState('All');
  return (
    <>
      <div className="filters">
        {FILTERS.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="folder">
        {contentData.filter((g) => filter === 'All' || g.platform === filter).map((g) => (
          <a key={g.slug} href={`/games/${g.slug}`} onPointerEnter={() => preload(g)} onFocus={() => preload(g)} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); open(`game-${g.slug}`); }}>
            <GameIcon game={g} />
            <strong>{g.title}</strong>
            <span>{g.downloads ?? g.platform}</span>
          </a>
        ))}
      </div>
    </>
  );
}
