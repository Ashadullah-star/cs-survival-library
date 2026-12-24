# CS Survival Library

A public React + TypeScript study library redesigned from the original ThreeUI Bestsellers Book Showcase source, as requested.

## Run

```sh
npm install
npm run dev -- --host 0.0.0.0 --port 3001 --strictPort
npm run build
npm run test:browser
```

The test suite uses system Chromium at `/usr/bin/chromium`; override with `CHROMIUM_PATH` when needed.

## Experience

- Horizontal 3D bookshelf: selected spines slide out and rotate to reveal animated covers. Mobile books stack and open on tap.
- DSA / Think in Structures, DBMS / The Honest Query, Operating Systems / Inside the Kernel.
- Navy theme, subject-specific lime/coral/sky accents, light mode, self-hosted Space Grotesk and Inter.
- Search subjects, chapter titles, and notes. `/` focuses search on desktop.
- Nine chapters with concise explanations, examples, and 27 quiz questions. Every quiz shows answer-specific feedback.
- Score 3/3 and select “Mark chapter complete” to record reading progress. Progress and theme are stored locally in the browser, with graceful fallback if storage is unavailable.
- Native modal reading view with chapter navigation, keyboard focus containment, Escape to close, and focus restoration. Reduced motion disables animation.

## Source lineage

Before redesigning, the original was fetched again from https://threeui.com/landing-pages/bestsellers-book-showcase.html and read. The original archive is retained in `/workspace/threeui-source/original-for-redesign.html`.

`src/Scene.tsx` adapts the original book/back/pages/front-cover layering, perspective and pointer tilt, selection transitions, focus restoration, and Escape dismissal into React state. The user explicitly replaced the exact-source preservation requirement. The old videos, copy, palette, and iframe rendering are no longer used by the app. `src/library.ts` contains the study content; `src/style.css` defines the redesigned bookshelf and original SVG/CSS animations.

Fonts are served locally with their OFL license files in `public/fonts/`. Original ThreeUI sources and license remain in `vendor/threeui` for attribution and history.

## Deploy to Vercel

Use Node.js 22 or newer. No environment variables, API keys, or backend are required.

```sh
npm ci
npm run build
npx vercel login
npx vercel --prod
```

Choose the project name `cs-survival-library`. The included `vercel.json` selects Vite, `npm run build`, and the `dist` output folder. The final domain depends on availability in your Vercel account.

## Upload to GitHub

Create an empty repository named `cs-survival-library`, then run these commands from this folder (replace YOUR_USERNAME):

```sh
git init -b main
git add .
git commit -m "Publish CS Survival Library"
git remote add origin https://github.com/YOUR_USERNAME/cs-survival-library.git
git push -u origin main
```

After uploading, connect the GitHub repository under the Vercel project's Settings > Git to enable automatic deployments. Alternatively, upload to GitHub first and import it at https://vercel.com/new using the Vite preset.

Progress and theme are stored in each visitor's browser. Changing domains starts separate browser storage; no progress is transferred automatically.
