import { useDesktop } from '../desktop.js';

const HORN = ['Next stop: Kadıköy', 'Tea is ready on the upper deck', 'The seagulls want your simit', 'Karaköy, please mind the gap'];
let horn = 0;

const stars = [[90, 60], [180, 130], [330, 70], [420, 160], [560, 50], [690, 120], [760, 40], [930, 90], [1040, 170], [1120, 60], [610, 200], [270, 210]];
const lights = [[218, 350], [246, 350], [232, 400], [300, 517], [460, 520], [560, 517], [600, 517], [820, 527], [1010, 527]];

export default function Wallpaper() {
  const { setToast } = useDesktop();
  return (
    <svg className="wallpaper" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop className="sky-a" /><stop offset="1" className="sky-b" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop className="sea-a" /><stop offset="1" className="sea-b" /></linearGradient>
      </defs>
      <path fill="url(#sky)" d="M-600-600h2400V545H-600z" />
      <g className="stars">{stars.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" />)}</g>
      <circle className="sun" cx="800" cy="400" r="95" />
      <circle className="moon" cx="860" cy="130" r="42" />
      <path className="haze" d="M0 440q150-60 300-30t320-20 300 10 280-20v165H0z" />
      <g className="far">
        <path d="M0 470h120v-30h60v30h70v-46h40v46h90v80H0zM860 480v-30h70v-30h60v40h90v-24h120v110H860z" />
        <path d="M430 545v-85q6-62 92-70 86 8 92 70v85zM519 392v-24h6v24zM396 545V350l8-34 8 34v195zM632 545V350l8-34 8 34v195z" />
      </g>
      <g className="near">
        <path d="M205 540V330h62v210zM196 330h80v-14h-80zM200 316l36-84 36 84zM234 232v-22h4v22zM0 512h205v33H0zM267 505h90v-20h70v26h260v-22h90v30h423v30H267z" />
      </g>
      <g className="lights">{lights.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height={y > 420 ? 9 : 16} />)}</g>
      <path fill="url(#sea)" d="M0 540h1200v160H0z" />
      <path className="glint" d="M730 552h140v5H730zM752 572h100v5H752zM770 594h60v5h-60zM740 616h110v4H740z" />
      <g className="gulls"><path d="M560 250q10-12 20 0 10-12 20 0M620 285q8-10 16 0 8-10 16 0M520 300q8-10 16 0 8-10 16 0" /></g>
      <g className="ferry" onClick={() => setToast(HORN[horn++ % HORN.length])}>
        <path fill="#35122f" d="M0 610h230l-22 32H24z" /><path fill="#fff3dc" d="M30 582h170v28H30zM60 560h110v22H60z" /><path fill="#ffc64b" d="M100 528h24v32h-24z" /><path fill="#35122f" d="M100 528h24v9h-24z" />
        <path className="ports" d="M42 590h14v10H42zM68 590h14v10H68zM94 590h14v10H94zM120 590h14v10h-14zM146 590h14v10h-14zM172 590h14v10h-14z" />
      </g>
    </svg>
  );
}
