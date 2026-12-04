# Covelo Intelligence — working rules

Public site for Covelo Advisors Limited, under the Covelo Intelligence brand. It deploys to GitHub Pages at https://covelointelligence.com.

Before editing, read `design-system/MASTER.md` and `src/content/site.ts`.

## What this site is

Two routes, linked as the top tabs (`/data-evaluation` and `/applied-research`):

- Data and evaluation: audits of training and evaluation data, standards and provenance, evals on real tasks
- Applied AI research alignment: how a product is used, turned into research priorities, alignment targets, evaluation criteria, and go-to-market decisions

Speak is the only case study, and only as written in `src/content/cases/speak.ts`. Do not add metrics, quotes, outcomes, dates, or named people. The logos in the conveyor (`public/logos/`) are the companies' own marks, shown in one gray; do not add a logo the owner has not confirmed.

## Boundaries

1. Keep every public sentence in `src/content/`. Components render those files. Do not hard-code new claims in markup.
2. Do not invent clients, customer logos, metrics, percentages, headcount, or team biographies. Do not add a case study the owner has not confirmed.
3. Do not add denials about software, platforms, or datasets. Describe the work.
4. The published contact is `contact@covelointelligence.com`. Do not name a person, and do not add a location.
5. Do not copy text, logos, or assets from other companies, including Standard Data, Vals AI, Applied Compute, or Pipeline Lab. The mark in `public/brand/` is original. Keep it that way.
6. Follow `design-system/MASTER.md` for color, type, and layout. Do not introduce a second visual system.

## Tooling

- **Styles.** Component `<style>` blocks and `src/styles/global.css` are the source of the current look. Tailwind CSS v4 (`@tailwindcss/vite`, entry `src/styles/tailwind.css`) is being adopted gradually: Preflight is off and utilities live in a cascade layer, so existing CSS always wins. New markup may use utilities and the `@theme` tokens (`text-ink`, `bg-paper`, `font-serif`, and so on). Do not mass-convert existing styles, and do not enable Preflight.
- **Motion.** `motion` drives `src/scripts/reveal.ts`, which fades in `[data-reveal]` elements below the fold. Use it sparingly, never on content visible at first paint, and always skip animation under `prefers-reduced-motion` (the conveyor already stops there).
- **Content.** Posts in `src/content/writing/` can be `.md` or `.mdx` (`@astrojs/mdx`). Post bodies are the owner's words, verbatim; Prettier ignores that folder.
- **Images.** Case and post artwork lives in `src/assets/` and renders through `astro:assets` (`<Image />`, sharp). Frontmatter `image` is a path relative to the post. Keep `public/` for files that need a fixed URL (brand, logos, favicon, CNAME).
- **SEO.** `src/components/BaseHead.astro` sets the title, description, canonical, Open Graph, Twitter, and JSON-LD for every page. Each page gets its own 1200×630 OG image, generated at build time by `src/pages/og/[slug].png.ts` from `src/lib/og.ts`. A new route needs an entry in `ogCards()` or it falls back to the home card. The sitemap comes from `@astrojs/sitemap`.
- **Icons.** Use `@lucide/astro` (`import X from "@lucide/astro/icons/x"`). `src/components/Arrow.astro` wraps the arrow used on links.

## Checks

```sh
npm ci
npm run validate
```

`npm run validate` is the release gate: `npm run check` (Astro diagnostics, ESLint, Prettier check), the production build, and tests over the generated pages. Run `npm run format` to fix formatting and `npm run lint:fix` for fixable lint errors.

For any visual change, compare screenshots before and after:

```sh
npm run build && npm run screenshots
```

This writes full-page desktop (1440px) and mobile (390px) PNGs of the key pages to `screenshots/` (git-ignored). It needs Playwright's Chromium (`npx playwright install chromium`) or `CHROME_PATH` pointing at an installed Chrome.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml` (the official Astro GitHub Pages action). The custom domain is `public/CNAME`. See `README.md` for the Pages and DNS steps that only a repository admin can click.
