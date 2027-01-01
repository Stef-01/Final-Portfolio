# Stefan Thottunkal, portfolio

Personal portfolio site spanning research, policy, and industry work in
digital health, precision medicine, clinical AI, and global health.

The live site is at [drstefan.com.au](https://drstefan.com.au). To see every role
and who did what, start at [Experience](https://drstefan.com.au/experience).

## Tech stack

- **Framework:** [React 18](https://react.dev/)
- **Build tool:** [Vite 6](https://vitejs.dev/) with `@vitejs/plugin-react-swc`
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + `tailwindcss-animate`
- **Animations:** [Motion](https://motion.dev/) (Framer Motion successor)
- **3D:** [three.js](https://threejs.org/) for the DNA model on the Research page (lazy-loaded)
- **Routing:** [React Router 7](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Font:** Schibsted Grotesk, bundled through Fontsource

## Getting started

Requires Node.js ≥ 18 and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Script              | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Vite dev server on port 3000              |
| `npm run build`     | Builds `dist/`, then writes the HTML of every page |
| `npm run typecheck` | `tsc --noEmit`, TypeScript only           |
| `npm run lint`      | ESLint                                    |

## Project structure

```
src/
  App.tsx               # Lazy route definitions; the router is passed in
  main.tsx              # Browser entry: takes over the prerendered HTML
  server/               # Build only: page rendering, structured data, llms.txt
  index.css             # Tailwind + plugin imports
  screens/              # Top-level route components (landing, project detail)
  pages/                # Route pages (Resume, Presentations, Policy, Research, Industry)
  components/           # Reusable section + UI components
  hooks/                # Custom hooks (useMediaQuery, usePageMeta, ...)
  lib/                  # Page titles and descriptions, contact links, motion tokens
  types/                # The content: projects, roles, papers, talks, timeline, bio
  assets/               # Images and webp assets
  styles/               # globals.css design tokens
scripts/prerender.mjs   # Writes dist/<page>/index.html, 404.html, llms.txt, sitemap.xml
```

## Routes

| Path             | Page                                          |
| ---------------- | --------------------------------------------- |
| `/`              | Home: hero, intro, the four areas, timeline, work, about |
| `/project/:id`   | Individual project case study                 |
| `/bio`           | Resume / bio                                  |
| `/presentations` | Conferences and invited talks                 |
| `/policy`        | Policy lane page                              |
| `/research`      | Research lane page                            |
| `/industry`      | Industry / ventures lane page                 |
| `/education`     | Teaching and curriculum roles                 |

## Short on the page, complete in the HTML

People see the short version of everything. The full version is one click away in
a `<details>` panel, so it is always in the page's HTML. The build renders every
page ahead of time, because most AI crawlers don't run JavaScript.

| To change                    | Edit                                               |
| ---------------------------- | -------------------------------------------------- |
| A project's short version    | `subtitle` and `brief` in `src/types/project.ts`   |
| Its full case study          | The other fields of the same project               |
| A role's one line, or detail | `summary` or `detail` in `src/types/roles.ts`      |
| Page titles and descriptions | `src/lib/pageMeta.ts`                              |

The build also writes `/llms.txt` (an index for AI tools), `/llms-full.txt` (the
whole record as plain text), JSON-LD on each page, `/sitemap.xml`, and
`/robots.txt`, all from the same data.

## Deployment

Vercel builds the site with the settings in `vercel.json`. Any other static host
works too, if it serves `<path>/index.html` for `<path>` and `404.html` for
unknown addresses.
