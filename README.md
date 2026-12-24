# Danyil Zhukovskyi — portfolio

Personal site of a fullstack engineer, in English and Ukrainian. The main case study is
[Delox](https://github.com/Eloquencert/DELOX), a Kanban workspace for teams.

- **Hero:** a 3D model of a system's layers (UI, API, data). Phones and browsers without WebGL get a static image.
- **Engineering Lab:** a working card-reorder demo. It uses fractional indexing ported from Delox, with an
  optimistic update and a rollback when the simulated save fails.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Three.js with React Three Fiber, GSAP, Lenis.

## Run

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build    # type check and production build into dist/
npm run preview  # serve the build locally
npm run lint
```

Before publishing, set `VITE_SITE_URL` in `.env` to the site's real address, without a trailing slash.
Link previews need it, because `og:image` only works with an absolute URL.

## Where things are

- `src/data/portfolioContent.ts`: all texts, in both languages
- `src/data/contacts.ts`: email and profile links
- `src/lib/fractionalIndex.ts`: the ordering algorithm behind the demo
