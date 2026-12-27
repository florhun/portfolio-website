// Writes one small HTML file per page, so a shared link shows that page's own title, text and picture.
import fs from 'node:fs';
import path from 'node:path';
import { contentData } from '../src/data/contentData.js';
import { experience, profile } from '../src/data/profile.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const template = fs.readFileSync('build/index.html', 'utf8');
const card = `${profile.site}/share.png`;
const gameList = `<ul>${contentData.map((g) => `<li><a href="/games/${g.slug}">${esc(g.title)}</a>: ${esc(g.summary)}</li>`).join('')}</ul>`;

const pages = [
  { url: '/', title: `${profile.name}, ${profile.title}`, text: profile.short, html: gameList },
  { url: '/games', title: `Games, ${profile.name}`, text: profile.short, html: gameList },
  { url: '/experience', title: `Experience, ${profile.name}`, text: 'Product management and game design at Go Games, Teek Games and MakeMake, as patch notes.', html: experience.map((e) => `<h2>${esc(e.role)}, ${esc(e.company)}</h2><p>${esc(e.dates)}</p><ul>${e.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`).join('') },
  { url: '/about', title: `About ${profile.name}`, text: profile.about[0], html: profile.about.map((p) => `<p>${esc(p)}</p>`).join('') },
  { url: '/cat', title: `Simit the cat, ${profile.name}`, text: 'One cat on an Istanbul quay, fed by everyone who visits. Has anybody fed it today?', html: '' },
  { url: '/cv', title: `CV, ${profile.name}`, text: profile.short, html: `<a href="${profile.cv}">Download the CV</a>` },
  ...contentData.map((g) => ({ url: `/games/${g.slug}`, title: `${g.title}, ${profile.name}`, text: `${g.summary}. My part: ${g.mine}`, image: fs.existsSync(`public/share/${g.slug}.jpg`) ? `${profile.site}/share/${g.slug}.jpg` : undefined, html: g.text.map((p) => `<p>${esc(p)}</p>`).join('') })),
];

for (const p of pages) {
  const head = `<title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.text)}" />
    <link rel="canonical" href="${profile.site}${p.url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${profile.site}${p.url}" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.text)}" />
    <meta property="og:image" content="${esc(p.image ?? card)}" />
    <meta name="twitter:card" content="summary_large_image" />`;
  const html = template
    .replace(/<!--share-->[\s\S]*<!--\/share-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root"><h1>${esc(p.title)}</h1><p>${esc(p.text)}</p>${p.html}</div>`);
  const file = path.join('build', p.url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
console.log(`Share pages written: ${pages.length}`);
