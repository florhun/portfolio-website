import { useState } from 'react';
import { experience, profile } from '../data/profile.js';
import { useDesktop } from '../desktop.js';

export function Notes() {
  return (
    <div className="notes">
      {experience.map((e) => (
        <section key={e.version}>
          <h3>{e.version} {e.company}</h3>
          <small>{e.role}, {e.dates}</small>
          <ul>{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </section>
      ))}
    </div>
  );
}

export function About() {
  const { setToast } = useDesktop();
  const copy = () => navigator.clipboard.writeText(profile.email).then(() => setToast('Email address copied'), () => setToast(profile.email));
  return (
    <div className="text">
      <div className="intro">
        {profile.photo && <figure className="photo"><img src={profile.photo} alt="Orhun Yeğenağa" /><figcaption>Orhun</figcaption></figure>}
        <div>
          <h3>Hi, I’m Orhun.</h3>
          <p>{profile.about[0]}</p>
        </div>
      </div>
      {profile.about.slice(1).map((p) => <p key={p}>{p}</p>)}
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <div className="links">
        <button onClick={copy}>Copy email</button>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
  );
}

export function Cv() {
  return (
    <div className="cv">
      <div className="links">
        <a href={profile.cv} download>Download PDF</a>
        <a href={profile.cv} target="_blank" rel="noreferrer">Open in a new tab</a>
      </div>
      <a href={profile.cv} target="_blank" rel="noreferrer"><img src="/cv-preview.png" width="1075" height="1520" alt="Preview of Orhun Yeğenağa’s CV" /></a>
    </div>
  );
}

const JUNK = [
  ['final_FINAL_v7_really.apk', 'It was not final.'],
  ['idea_from_3am.txt', '“What if match-3, but it is a tax form?”'],
  ['skip_button_1px.fig', 'Someone asked for it. We said no.'],
  ['tutorial_42_steps.pptx', 'Nobody reached step 3.'],
];

export function Trash() {
  const [empty, setEmpty] = useState(false);
  const { setToast } = useDesktop();
  if (empty) return <div className="text"><p>Empty. Killing things early is a skill.</p><div className="links"><button onClick={() => setEmpty(false)}>Undo</button></div></div>;
  return (
    <div className="trash">
      {JUNK.map(([name, note]) => <button key={name} onClick={() => setToast(note)}>{name}</button>)}
      <div className="links"><button onClick={() => setEmpty(true)}>Empty trash</button></div>
    </div>
  );
}
