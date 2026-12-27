# yegenaga.me

Orhun Yeğenağa's portfolio as a small desktop over Istanbul. React and Vite.

    npm install
    npm run dev       # work on it locally
    npm run build     # writes the site to build/

- Games: `src/data/contentData.js`. Copy a block to add one and put its pictures in `public/media/<slug>/`.
- Profile and work experience: `src/data/profile.js`.
- Simit the cat walks on the taskbar: `src/components/Cat.jsx`. The shared meals are in `src/cat.js` (public playhtml server, room `iskele-kedisi`).
- CV: replace `public/CV_OrhunYegenaga.pdf` and its picture `public/cv-preview.png`.
- `scripts/share-pages.mjs` gives every page its own link preview. The pictures are in `public/share/`.
- Old `/projects/<number>` links still open the right game.
