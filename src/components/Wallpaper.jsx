import { memo, useEffect, useRef } from 'react';
import { useDesktop } from '../desktop.js';
import { bodies, realHour } from '../sky.js';

const HORN = ['Next stop: Kadıköy', 'Tea is ready on the upper deck', 'The seagulls want your simit', 'Karaköy, please mind the gap'];
let horn = 0;

const STARS = [[90, 60], [180, 130], [330, 70], [420, 160], [560, 50], [690, 120], [760, 40], [930, 90], [1040, 170], [1120, 60], [610, 200], [270, 210], [500, 110], [860, 210], [40, 190], [1170, 230]];

// Waterfront houses: x, width, height, roof (p = pitched, f = flat), lighter front?
const HOUSES = [[-4, 46, 62, 'p'], [42, 38, 84, 'f', 1], [80, 50, 58, 'p', 1], [130, 34, 74, 'p'], [164, 41, 52, 'f', 1], [267, 44, 70, 'p', 1], [311, 36, 52, 'f'], [347, 48, 82, 'p'], [395, 40, 44, 'f', 1], [435, 42, 40, 'p'], [477, 34, 50, 'f', 1], [511, 40, 34, 'p'], [1012, 44, 48, 'p'], [1056, 38, 66, 'f', 1], [1094, 50, 54, 'p', 1], [1144, 36, 40, 'f']];

function House({ h: [x, w, tall, roof, light] }) {
  const top = 545 - tall;
  const cols = w > 42 ? 3 : 2;
  const gap = w / (cols + 0.5);
  const panes = [];
  for (let y = top + 10; y < 526; y += 17) for (let c = 0; c < cols; c += 1) if ((x + y * 3 + c * 5) % 7 > 1) panes.push(`M${(x + gap * (c + 0.45)).toFixed(1)} ${y}h6v9h-6z`);
  return (
    <>
      <path className={light ? 'near2' : 'near'} d={`M${x} ${top}h${w}v${tall}h-${w}z`} />
      <path className="roof" d={roof === 'p' ? `M${x - 3} ${top}l${w / 2 + 3}-15 ${w / 2 + 3} 15z` : `M${x - 2} ${top - 4}h${w + 4}v5h-${w + 4}z`} />
      <path className="glass" d={panes.join('')} />
    </>
  );
}

// The bridge stands right of the middle. A phone shows only about x 442 to 758: one tower, half the span and the small mosque.
const DECK = 482;
const TOWERS = [634, 914];
const TOP = 332;
const GAP = 280 / 18;
// Its vertical cables, left to right. They carry the pride lights and get shorter towards both ends.
const side = (n) => TOP + ((n * GAP) / 120) * (DECK - TOP);
const HANGERS = [
  ...[7, 6, 5, 4, 3, 2, 1].map((n) => [TOWERS[0] - n * GAP, side(n)]),
  ...Array.from({ length: 17 }, (_, i) => { const u = (i + 1) / 18; return [TOWERS[0] + 280 * u, TOP + 540 * u * (1 - u)]; }),
  ...[1, 2, 3, 4, 5, 6, 7].map((n) => [TOWERS[1] + n * GAP, side(n)]),
];

const LIGHTS = ['#ff2e3f', '#ff9417', '#ffe81f', '#1fdc62', '#3f86ff', '#c04dff'];

const Bird = ({ x = 0, y = 0, s = 1, delay = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g className="wing" style={{ animationDelay: `${delay}s` }}><path className="gull-wing" d="M-5 0Q-14-22-27-19q8 5 14 20z" /><path className="gull-tip" d="M-27-19q5 3 8 8l5-4q-6-5-13-4z" /></g>
    <path className="gull-body" d="M-21 2q12-8 27-5 6-5 12-1l-1 4Q6 9-9 6z" />
    <path className="gull-beak" d="M17-3l8 3-8 1z" />
    <g className="wing" style={{ animationDelay: `${delay}s` }}><path className="gull-wing" d="M-3 0Q4-24 19-25 9-15 9 1z" /><path className="gull-tip" d="M19-25q-7 1-12 7l5 3q3-6 7-10z" /></g>
  </g>
);

const Cloud = ({ y, s, delay }) => (
  <g className="cloud" style={{ animationDelay: `${delay}s` }}>
    <path transform={`translate(0 ${y}) scale(${s})`} d="M10 60q-22-2-20-19 3-15 20-13Q18 4 44 8q16 2 22 17 8-7 19-2 9 4 9 13 23-3 25 12 1 12-15 12z" />
  </g>
);

function Wallpaper({ moveTo }) {
  const { setToast } = useDesktop();
  const sun = useRef(null);
  const moon = useRef(null);

  const move = (hour) => {
    const at = bodies(hour);
    sun.current?.setAttribute('transform', `translate(${at.sun[0].toFixed(1)} ${at.sun[1].toFixed(1)})`);
    moon.current?.setAttribute('transform', `translate(${at.moon[0].toFixed(1)} ${at.moon[1].toFixed(1)})`);
  };
  moveTo.current = move;
  useEffect(() => { if (!sun.current.hasAttribute('transform')) move(realHour()); });

  return (
    <svg className="wallpaper" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1=".45" x2="0" y2="1"><stop className="sky-a" /><stop offset=".55" className="sky-m" /><stop offset="1" className="sky-b" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop className="sea-a" /><stop offset="1" className="sea-b" /></linearGradient>
      </defs>
      <path fill="url(#sky)" d="M-600-600h2400V560H-600z" />
      <g className="stars">{STARS.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 1.7 : 2.6} />)}</g>
      <g className="sun" ref={sun}><circle className="glow" r="92" /><circle className="disc" r="62" /></g>
      <g className="moon" ref={moon}><circle r="40" /><circle className="crater" cx="-12" cy="-8" r="8" /><circle className="crater" cx="13" cy="12" r="6" /><circle className="crater" cx="10" cy="-17" r="4" /></g>
      <Cloud y={70} s={1.25} delay={-50} /><Cloud y={170} s={0.8} delay={-112} /><Cloud y={30} s={0.7} delay={-140} />
      <g className="flock" style={{ animationDelay: '-4s' }}><Bird y={210} s={0.9} /><Bird x={-62} y={236} s={0.7} delay={-0.3} /><Bird x={-88} y={196} s={0.6} delay={-0.5} /></g>
      <g className="flock left" style={{ animationDuration: '47s', animationDelay: '-30s' }}><Bird y={120} s={0.55} flip delay={-0.2} /><Bird x={46} y={138} s={0.5} flip delay={-0.45} /></g>

      <path className="hill" d="M0 470q90-52 210-34t230-22 250 8 220-30 290 20v148H0z" />
      <path className="far" d="M800 546q90-62 200-69t200-22v91z" />
      {/* Small mosque on the hill */}
      <g transform="translate(256 283) scale(.42)">
        <path className="far" d="M432 545v-88h20q6-56 70-66 64 10 70 66h20v88zM519 393v-22h6v22zM446 462q2-26 24-28 22 2 24 28zM550 462q2-26 24-28 22 2 24 28zM396 545V350l8-34 8 34v195zM632 545V350l8-34 8 34v195zM393 372h22v6h-22zM393 420h22v6h-22zM629 372h22v6h-22zM629 420h22v6h-22z" />
        <path className="glass" opacity=".7" d="M486 470q0-9 5-9t5 9v12h-10zM506 470q0-9 5-9t5 9v12h-10zM526 470q0-9 5-9t5 9v12h-10zM546 470q0-9 5-9t5 9v12h-10z" />
      </g>
      {/* Bosphorus Bridge */}
      <path className="bridge" d={TOWERS.map((x) => `M${x - 15} 548l3-${548 - TOP + 4}h8l-1 ${548 - TOP + 4}zM${x + 15} 548l-3-${548 - TOP + 4}h-8l1 ${548 - TOP + 4}z`).join('')} />
      <path className="bridge" d={TOWERS.map((x) => `M${x - 11} ${TOP + 4}h22v8h-22zM${x - 12} 404h24v7h-24zM${x - 21} 538h42v10h-42z`).join('')} />
      <path className="bridge" d={`M500 ${DECK}h560v9H500zM572 ${DECK}h7v66h-7zM970 ${DECK}h7v66h-7z`} />
      <path className="bridge-cable" d={`M514 ${DECK}L${TOWERS[0]} ${TOP}Q774 ${TOP + 270} ${TOWERS[1]} ${TOP}L1034 ${DECK}`} />
      <path className="bridge-cable thin" d={HANGERS.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}V${DECK}`).join('')} />
      <g className="strip-light">
        {HANGERS.map(([x, y], i) => <path key={x} className="drop" stroke={LIGHTS[i % 6]} d={`M${x.toFixed(1)} ${(y + 3).toFixed(1)}V${DECK}`} style={{ animationDelay: `${i * -0.2}s` }} />)}
      </g>

      {HOUSES.map((h) => <House key={h[0]} h={h} />)}
      {/* Galata Tower */}
      <path className="near" d="M203 545l3-205h60l3 205zM196 340h80v-12h-80zM203 328v-26h66v26z" />
      <path className="roof" d="M196 302l40-88 40 88zM234 216v-24h4v24z" />
      <path className="glass" d="M211 325v-11q0-7 4-7t4 7v11zM226 325v-11q0-7 4-7t4 7v11zM241 325v-11q0-7 4-7t4 7v11zM256 325v-11q0-7 4-7t4 7v11zM218 366q0-6 4-6t4 6v12h-8zM246 366q0-6 4-6t4 6v12h-8zM232 416q0-6 4-6t4 6v14h-8zM218 466q0-6 4-6t4 6v12h-8zM246 466q0-6 4-6t4 6v12h-8z" />
      <path className="shade" d="M240 340h26l3 205h-29zM240 302h29v26h-29zM236 214l40 88h-40zM204 396h64v3h-64zM204 446h65v3h-65z" />
      <path className="near" d="M0 536h560l10 10H0zM980 546l10-10h210v10z" />

      <path fill="url(#sea)" d="M-600 545h2400v160H-600z" />
      <path className="glint" d="M730 555h140v4H730zM752 573h100v5H752zM770 594h60v5h-60zM740 616h110v4H740z" />
      <path className="ripple" d="M60 566h70v3H60zM300 574h90v3h-90zM520 560h54v3h-54zM980 566h84v3h-84zM1080 600h70v3h-70zM420 606h60v3h-60zM150 660h110v3H150zM560 668h130v3H560zM930 652h100v3H930z" />
      {/* Fishing boat */}
      <g transform="translate(1010 575)"><path className="roof" d="M0 14h70l-9 14H10z" /><path className="near2" d="M18 2h20v12H18z" /><path className="cable" style={{ strokeWidth: 2 }} d="M48 14V-12M48-12l18 26" /></g>
      <g className="ferry" onClick={() => setToast(HORN[horn++ % HORN.length])}>
        <path className="ripple" d="M-54 640h290v4H-54zM-30 648h230v3H-30z" />
        <path fill="#35122f" d="M0 610h230l-22 32H24z" /><path fill="#d8453c" d="M5 617h220l-4 6H9z" /><path fill="#fff3dc" d="M30 582h170v28H30zM60 560h110v22H60z" /><path fill="#e6d3b4" d="M30 606h170v4H30zM60 578h110v4H60z" /><path fill="#ffc64b" d="M100 528h24v32h-24z" /><path fill="#35122f" d="M100 528h24v9h-24z" />
        <path className="ports" d="M42 590h14v10H42zM68 590h14v10H68zM94 590h14v10H94zM120 590h14v10h-14zM146 590h14v10h-14zM172 590h14v10h-14zM70 566h12v8H70zM90 566h12v8H90zM124 566h12v8h-12zM144 566h12v8h-12z" />
      </g>
    </svg>
  );
}

export default memo(Wallpaper);
