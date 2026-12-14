# Jack Ferrence · Personal Portfolio

[Visit jackferrence.com](https://jackferrence.com/) · [Résumé](https://jackferrence.com/resume/)

My portfolio for technical sales, solutions consulting, and AI operations. It includes project screens, case studies, live demos, sample data, and public source links. The freelance web design site is available at [/web-design/](https://jackferrence.com/web-design/).

## Run locally

Requires Node.js 22.13 or later. Use the version in `.nvmrc` when available.

```sh
npm ci
npm run dev
```

Run `npm test` to type-check, build the static site, and verify the production routes and metadata. Use `npm run preview` to preview the resulting `dist/` directory. The portfolio build requires no environment variables.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/pages/index.astro` | Portfolio homepage |
| `src/pages/work/[id].astro` | Project case-study pages |
| `public/projects/` | Project screenshots, workflow illustrations, and sample export |
| `src/pages/resume.astro` | Web résumé with print styling |
| `src/data/portfolio.ts` | Profile information and case studies |
| `src/layouts/PortfolioLayout.astro` | Shared portfolio layout and metadata |
| `src/pages/web-design/` and `src/data/site.ts` | Freelance web design and business information |
| `public/demos/` | Static service-business demo sites |
| `scripts/verify-build.mjs` | Production output checks |

The site uses Astro, TypeScript, and static HTML. Production is served by Vercel. The repository includes a Netlify configuration for the legacy marketing pages.
