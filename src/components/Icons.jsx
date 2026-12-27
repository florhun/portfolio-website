import { useState } from 'react';

const Tile = ({ color, children }) => (
  <svg className="tile" viewBox="0 0 46 46" aria-hidden="true">
    <rect x="3" y="3" width="40" height="40" rx="9" style={{ fill: color, stroke: 'var(--tile-line)' }} strokeWidth="3" />
    <g style={{ fill: 'var(--tile-paper)', stroke: 'var(--tile-line)' }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">{children}</g>
  </svg>
);
export const FolderIcon = () => <Tile color="var(--tile-1)"><path d="M10 15h10l3 4h13v15H10z" /></Tile>;
export const NotesIcon = () => <Tile color="var(--tile-2)"><path d="M13 11h20v24H13zM18 18h10M18 24h10M18 30h5" /></Tile>;
export const CvIcon = () => <Tile color="var(--tile-3)"><path d="M14 9h13l6 6v22H14z" /><path d="M27 9v6h6M18 22h11M18 27h11M18 32h7" style={{ fill: 'none' }} /></Tile>;
export const AboutIcon = () => <Tile color="var(--tile-4)"><circle cx="23" cy="17" r="6" /><path d="M12 36q2-11 11-11t11 11z" /></Tile>;
export const LightIcon = () => <Tile color="var(--tile-5)"><circle cx="23" cy="23" r="10" style={{ fill: '#ffe14b' }} /></Tile>;
export const CatIcon = () => <Tile color="var(--tile-2)"><path d="M12 23V11l7 5h8l7-5v12q0 12-11 12T12 23z" /><path d="M18 24v1M28 24v1M21 29l2 1 2-1" style={{ fill: 'none' }} /></Tile>;
export const TrashIcon = () => <Tile color="var(--tile-6)"><path d="M14 17h18l-2 19H16zM11 17h24M19 12h8v5h-8zM20 22v9M26 22v9" /></Tile>;

// Shows the logo, and the initials if a game has no picture yet.
export function GameIcon({ game }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="game-icon" style={{ background: game.color }}>
      {failed || !game.icon ? game.title.split(/[\s-]+/).map((s) => s[0]).join('').slice(0, 2).toUpperCase()
        : <img src={game.icon} alt="" onError={() => setFailed(true)} />}
    </span>
  );
}
