# Small Wonders

A quiet little corner of the internet, made for small moments of delight.

Right now, there's a seedling here. Click or tap to water it and its leaves
wiggle, or just sit with the mouse and the snail for a while. There's nothing to
win and nothing to sign up for.

![Design mockup of a seedling with a mouse and a snail beside it](docs/mockup.png)

*Design mockup*

## Getting started

You need [Node.js](https://nodejs.org/) and npm.

```sh
npm install
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and build the site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run images -- "<art folder>"` | Regenerate the optimized images in `src/assets/` from the original art, which is not in this repo |

## How it's built

A static page made with HTML, CSS and TypeScript, built with
[Vite](https://vite.dev/). Animations use CSS and the Web Animations API, with a
gentler version for visitors who prefer reduced motion. There is no backend, and
no cookies, analytics or accounts.

## Docs

- [Requirements](docs/requirements.md)
- [Tech spec](docs/tech-spec.md)
