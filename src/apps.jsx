// Every window on the desktop. Game windows are created from contentData.js.
import { Suspense, lazy } from 'react';
import { contentData } from './data/contentData.js';
import { profile } from './data/profile.js';
import { AboutIcon, CvIcon, FolderIcon, CatIcon, LightIcon, NotesIcon, TrashIcon, GameIcon } from './components/Icons.jsx';
import Games from './components/Games.jsx';
import GameDetail from './components/GameDetail.jsx';
import { About, Cv, Notes, Trash } from './components/Pages.jsx';
import LitButton from './components/LitButton.jsx';

// The cat and its live connection load only when somebody opens the window.
const Cat = lazy(() => import('./components/Cat.jsx'));
const CatWindow = () => <Suspense fallback={<p>Calling the cat…</p>}><Cat /></Suspense>;

const main = [
  { id: 'games', path: '/games', name: 'Games', icon: <FolderIcon />, width: 460, Body: Games },
  { id: 'notes', path: '/experience', name: 'Patch notes', icon: <NotesIcon />, width: 390, Body: Notes },
  { id: 'cv', path: '/cv', name: 'CV.pdf', icon: <CvIcon />, width: 520, Body: Cv },
  { id: 'about', path: '/about', name: 'About me', icon: <AboutIcon />, width: 500, Body: About },
  { id: 'lit', path: '/lit-button', name: 'Lit Button', icon: <LightIcon />, width: 320, Body: LitButton },
  { id: 'cat', path: '/cat', name: 'Simit the cat', icon: <CatIcon />, width: 400, Body: CatWindow },
  { id: 'trash', path: '/trash', name: 'Trash', icon: <TrashIcon />, width: 340, Body: Trash },
];

const games = contentData.map((game) => ({
  id: `game-${game.slug}`,
  path: `/games/${game.slug}`,
  name: game.title,
  icon: <GameIcon game={game} />,
  width: 620,
  Body: () => <GameDetail game={game} />,
}));

export const desktopApps = main;
export const apps = [...main, ...games];
export const appById = Object.fromEntries(apps.map((a) => [a.id, a]));

export function appByPath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const old = path.match(/^\/projects\/(\d+)$/); // links from the previous site
  if (old) {
    const game = contentData.find((g) => g.oldId === Number(old[1]));
    return game ? appById[`game-${game.slug}`] : appById.games;
  }
  return apps.find((a) => a.path === path);
}

export const titleFor = (app) => (app ? `${app.name}, ${profile.name}` : `${profile.name}, ${profile.title}`);
