import { useState } from 'react';

const Tile = ({ color, children }) => (
  <svg className="tile" viewBox="0 0 46 46" aria-hidden="true">
    <rect x="3" y="3" width="40" height="40" rx="9" fill={color} stroke="#35122f" strokeWidth="3" />
    <g fill="#fff8ee" stroke="#35122f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">{children}</g>
  </svg>
);
export const FolderIcon = () => <Tile color="#ffc64b"><path d="M10 15h10l3 4h13v15H10z" /></Tile>;
export const NotesIcon = () => <Tile color="#8fd3c4"><path d="M13 11h20v24H13zM18 18h10M18 24h10M18 30h5" /></Tile>;
export const CvIcon = () => <Tile color="#fff8ee"><path d="M14 9h13l6 6v22H14z" /><path d="M27 9v6h6M18 22h11M18 27h11M18 32h7" fill="none" /></Tile>;
export const AboutIcon = () => <Tile color="#c9a2f0"><circle cx="23" cy="17" r="6" /><path d="M12 36q2-11 11-11t11 11z" /></Tile>;
export const LightIcon = () => <Tile color="#ff6f59"><circle cx="23" cy="23" r="10" fill="#ffe14b" /></Tile>;
export const TrashIcon = () => <Tile color="#a9c3d6"><path d="M14 17h18l-2 19H16zM11 17h24M19 12h8v5h-8zM20 22v9M26 22v9" /></Tile>;

// Shows the store icon or cover, and the initials if the picture cannot load.
export function GameIcon({ game }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="game-icon" style={{ background: game.color }}>
      {failed ? game.title.split(/[\s-]+/).map((s) => s[0]).join('').slice(0, 2).toUpperCase()
        : <img src={game.icon ?? game.cover} alt="" referrerPolicy="no-referrer" onError={() => setFailed(true)} />}
    </span>
  );
}
