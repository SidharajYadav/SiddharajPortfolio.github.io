# Siddharaj Yadav — Portfolio

Personal portfolio built with React, TypeScript and Vite, styled with hand-written CSS design tokens (Hallmark's Ink theme: plain black and white, Epilogue and IBM Plex Mono).

Live: https://sidharajyadav.github.io/SiddharajPortfolio.github.io1/

## Features

- Minimal black and white theme (dark, the default) with a white paper light mode, saved per visitor; the About portrait shows in light mode only
- A custom cursor (a dot and a trailing ring that invert what they cover; the ring grows over links and says Drag over the globe), drawn only for mouse and trackpad users who have not asked for reduced motion
- A career timeline in the hero, placed from the real start date of each role
- A live GitHub section: repository count, languages and the most recently pushed repositories, read from the public GitHub API with a fallback link if it is unreachable
- Four 3D models in one thin line, left out for reduced-motion, low-power and no-WebGL visitors: a torus knot in the hero, a neural network in the lead AI tile, a drag-to-turn globe of every tool, and a nested cube in the contact head
- Hero with the current role at a glance, then the work as a filterable index of projects
- Dedicated AI Lab (RAG chatbot, prompt tooling, agents), experience timeline, skills and certifications
- No render-blocking scripts or heavy libraries on the first screen; respects reduced motion
- SEO metadata, Open Graph image and `Person` structured data

## Getting started

Requires Node 22 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev        # http://localhost:5173/SiddharajPortfolio.github.io1/
```

| Script            | What it does                       |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the dev server               |
| `npm run build`   | Type-check and build to `dist/`    |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | ESLint                             |
| `npm test`        | Vitest (data integrity + UI tests) |
| `npm run format`  | Prettier                           |

## Updating content

All copy lives in [`src/data/profile.ts`](src/data/profile.ts): bio, stats, skills, experience, projects and
social links. Entries marked `TODO(content)` still need confirming. `npm test` validates the data (unique
ids, valid URLs, every project links somewhere).

## Project structure

```
src/
  data/          profile content + types
  sections/      page sections (Hero, About, Skills, Experience, Projects, AIShowcase, Contact)
  components/    layout (Navbar, Footer), theme, UI kit (Button, Card, Badge, TiltCard, ...)
  three/         the lazy-loaded 3D stack map (React Three Fiber)
  hooks/         theme, reduced motion, in-view, scroll spy, 3D capability checks
  lib/           navigation + project filtering helpers
public/          favicon, OG image, robots.txt
scripts/         source SVG for the OG image
```

## Deployment

`.github/workflows/deploy.yml` lints, tests, builds and deploys `dist/` to GitHub Pages on every push to
`main` (pull requests run the checks only).

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and select
**GitHub Actions**.

If the repository is renamed (for example to `SidharajYadav.github.io`), update `BASE_PATH` in
`vite.config.ts` and the absolute URLs in `index.html`.

## Project screenshots

`public/screens/*.jpg` are captures of the live sites (taken with Hallmark's `capture.mjs`). To refresh one, run
`node .claude/skills/hallmark/scripts/capture.mjs <url> --sizes desktop --scale 1 --out <dir>` and replace the file.
