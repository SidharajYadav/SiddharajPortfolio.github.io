<<<<<<< HEAD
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
=======
# My Portfolio 
Welcome to my portfolio! This project showcases my skills, projects, and experiences as a web developer.        
   
### Weblink: [Live Website](https://sidharajyadav.github.io/SiddharajPortfolio.github.io/)
## Some Images:
<img width="450px;"  src="https://github.com/SidharajYadav/SiddharajPortfolio.github.io/blob/main/public/siddharajPort.jpg"/>
<img width="450px;" src="https://github.com/SidharajYadav/SiddharajPortfolio.github.io/blob/main/public/SidSkills.jpg"/>
<img width="450px;" src="https://github.com/SidharajYadav/SiddharajPortfolio.github.io/blob/main/public/sidExpe.jpg"/>
<img width="450px;" src="https://github.com/SidharajYadav/SiddharajPortfolio.github.io/blob/main/public/sidEdu.jpg"/>
<img width="450px;" src="https://github.com/SidharajYadav/SiddharajPortfolio.github.io/blob/main/public/sidProject.jpg"/>
 
## Introduction
My Portfolio is a React.js application that serves as an online portfolio to showcase my work, skills, and achievements. It provides an overview of my background, displays my projects, and offers a way to contact me.

## Features
- About Me: An overview of my background, skills, and experiences.
- Projects: A collection of my notable projects with descriptions, screenshots, and links.
- Skills: A list of my technical skills and proficiencies.
- Resume: A link to download my resume.
- Contact: A form to send me messages or inquiries.

## Technologies Used
- React.js: A JavaScript library for building user interfaces.
- HTML5 & CSS3: Markup and styling languages for building web pages.
- JavaScript: A programming language for adding interactivity to web applications.
- Style-Components: A CSS framework for creating responsive and mobile-first designs.
- Git: A version control system for tracking changes and collaborating on projects.
- GitHub Pages: A platform for hosting and deploying web applications.
- Three.js - 3d models 

## Installation
To run this portfolio locally, follow these steps:
1. Install the dependencies: `npm install`
2. Start the development server: `npm start`
3. Open your browser and visit: `http://localhost:3000`

## Usage
After installing and running the project locally, you can navigate through the different sections of the portfolio using the navigation menu. Explore the About Me section to learn more about my background and skills. Visit the Projects section to see detailed information about my projects, including descriptions and screenshots. Use the Contact section to send me a message or inquiry.

## Contributing
Contributions are welcome! If you'd like to contribute to My Portfolio, please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix: `git checkout -b my-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin my-feature`
5. Open a pull request.
https://sidharajyadav.github.io/SiddharajPortfolio.github.io/
>>>>>>> 322352e625d18101b0117c3fa63fcdb390c6b570
