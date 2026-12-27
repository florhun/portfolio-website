import { useState } from 'react';
import { GameIcon } from './Icons.jsx';

function Shot({ src, title, n }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <a href={src} target="_blank" rel="noreferrer"><img src={src} alt={`${title} screenshot ${n}`} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} /></a>;
}

export default function GameDetail({ game }) {
  const [play, setPlay] = useState(false);
  const facts = [['Studio', game.studio], ['Publisher', game.publisher], ['Platform', game.platform], ['Year', game.date], ['Genre', game.genre], ['Tools and skills', game.skills.join(', ')]].filter(([, v]) => v);
  return (
    <article className="game">
      <header>
        <GameIcon game={game} />
        <div>
          <h3>{game.title}</h3>
          <p>{game.summary}</p>
        </div>
        {game.downloads && <div className="big-number"><b>{game.downloads}</b>downloads</div>}
      </header>
      <div className="mine" style={{ '--c': game.color }}>
        <h4>My part</h4>
        <p>{game.mine}</p>
      </div>
      {(game.links.length > 0 || game.note) && (
        <div className="links">
          {game.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
          {game.note && <span>{game.note}</span>}
        </div>
      )}
      {game.video && (
        <div className="video">
          {play ? <iframe src={`https://www.youtube-nocookie.com/embed/${game.video}?autoplay=1`} title={`${game.title} video`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            : (
              <button onClick={() => setPlay(true)} aria-label={`Play the ${game.title} video`} style={{ background: game.color }}>
                <img src={`https://i.ytimg.com/vi/${game.video}/hqdefault.jpg`} alt="" onError={(e) => { e.currentTarget.hidden = true; }} />
                <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#ffc64b" stroke="#35122f" strokeWidth="4" /><path d="M24 18l20 12-20 12z" fill="#35122f" /></svg>
              </button>
            )}
        </div>
      )}
      {game.images?.length > 0 && <div className="shots" tabIndex={0} role="group" aria-label="Screenshots">{game.images.map((src, i) => <Shot key={src} src={src} title={game.title} n={i + 1} />)}</div>}
      {game.text.map((p) => <p key={p}>{p}</p>)}
      <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </article>
  );
}
