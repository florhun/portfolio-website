// Every window on the desktop. Game windows are created from contentData.js.
import { contentData } from './data/contentData.js';
import { profile } from './data/profile.js';
import { AboutIcon, CvIcon, FolderIcon, LightIcon, NotesIcon, TrashIcon, GameIcon } from './components/Icons.jsx';
import Games from './components/Games.jsx';
import GameDetail from './components/GameDetail.jsx';
import { About, Cv, Notes, Trash } from './components/Pages.jsx';
import LitButton from './components/LitButton.jsx';

const main = [
  { id: 'games', path: '/games', name: 'Games', icon: <FolderIcon />, width: 460, Body: Games },
  { id: 'notes', path: '/experience', name: 'Patch notes', icon: <NotesIcon />, width: 390, Body: Notes },
  { id: 'cv', path: '/cv', name: 'CV.pdf', icon: <CvIcon />, width: 520, Body: Cv },
  { id: 'about', path: '/about', name: 'About me', icon: <AboutIcon />, width: 400, Body: About },
  { id: 'lit', path: '/lit-button', name: 'Lit Button', icon: <LightIcon />, width: 320, Body: LitButton },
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
