# Covelo Intelligence

Public website for [Covelo Advisors Limited](https://covelointelligence.com). The brand is Covelo Intelligence. The page describes two lines of work: data and evaluation, and applied alignment of research and models to real use. The Speak note is the only case study.

It is a static Astro site, deployed to GitHub Pages on every push to `main`.

## Edit the copy

All public sentences live in [`src/content/`](src/content): the hero, practices, point of view, and contact lines in [`site.ts`](src/content/site.ts), the Speak note in [`cases/speak.ts`](src/content/cases/speak.ts), and posts as Markdown or MDX in [`writing/`](src/content/writing). The pages only render those files.

What is intentionally unspecified, and should stay that way until it is real:

- No client names, logos, or engagement counts
- No metrics, percentages, or performance claims
- No team list or biographies

The contact address is `contact@covelointelligence.com`. Do not put a person’s name or a location on the page. Replace the public sentences in `src/content/site.ts` when the firm wants different language.

## Logo

Hand-drawn SVG, original to Covelo:

- `public/brand/mark.svg` — mark only (also copied to `public/favicon.svg`)
- `public/brand/logo.svg` — mark plus wordmark

The header uses the mark with the wordmark set in the site font. Construction notes are in [`design-system/MASTER.md`](design-system/MASTER.md).

## Stack

- Astro, static output, TypeScript
- Self-hosted fonts via Fontsource (Newsreader, Inter, IBM Plex Mono)
- Tailwind CSS v4 via `@tailwindcss/vite`, adopted gradually: no Preflight, utilities in a cascade layer under the existing CSS ([`src/styles/tailwind.css`](src/styles/tailwind.css))
- [Motion](https://motion.dev) for a small scroll reveal ([`src/scripts/reveal.ts`](src/scripts/reveal.ts)), off under `prefers-reduced-motion`
- `@astrojs/mdx` for posts, `astro:assets` with sharp for case and post artwork in `src/assets/`
- `@astrojs/sitemap`, plus title, description, canonical, Open Graph and Twitter tags on every page, and a per-page 1200×630 OG image generated at build time ([`src/pages/og/[slug].png.ts`](src/pages/og/[slug].png.ts))
- Icons from `@lucide/astro`
- Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`) and ESLint (`eslint-plugin-astro`, `typescript-eslint`)
- `site` is `https://covelointelligence.com` (no path prefix, because of the custom domain)

## Commands

```sh
npm ci
npm run dev           # local server
npm run format        # Prettier, write
npm run format:check  # Prettier, check only
npm run lint          # ESLint (lint:fix to autofix)
npm run check         # astro check + lint + format:check
npm run build
npm run test          # tests over dist/
npm run validate      # check + build + test
npm run screenshots   # Playwright, desktop and mobile, key pages -> screenshots/
```

`npm run validate` is the gate. Run it before pushing. `npm run test` and `npm run screenshots` read `dist/`, so build first if you run them on their own. The screenshot script serves `dist/` itself (or uses `BASE_URL`) and needs Playwright's Chromium (`npx playwright install chromium`) or `CHROME_PATH` set to an installed Chrome.

## Deploy

`.github/workflows/deploy.yml` uses the official Astro GitHub Pages workflow (`withastro/action` and `actions/deploy-pages`) on every push to `main`, and when someone runs it by hand.

`public/CNAME` contains `covelointelligence.com`. Astro copies it into the published site, which is how GitHub Pages learns the custom domain.

A repository admin still has to do three things GitHub will not infer from the workflow file alone:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.** Until this is set, the workflow cannot publish.
2. **DNS at the domain registrar**, pointing `covelointelligence.com` at GitHub Pages. For the apex domain, GitHub’s current A records are `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. A `www` host, if used, is a CNAME to `elvzhangg.github.io`.
3. **Settings → Pages → Enforce HTTPS**, after the certificate has been issued. GitHub will not serve HTTPS for the custom domain until DNS is in place and the certificate exists.

The repository has to be public, or on a plan that includes GitHub Pages for private repositories. This repository is public, so the free Pages offering applies.

Changes currently go straight to `main`, which deploys on push.
