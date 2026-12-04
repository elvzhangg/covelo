# Covelo Intelligence

Public website for [Covelo Advisors Limited](https://covelointelligence.com), a Hong Kong consultancy. The brand is Covelo Intelligence. The site explains the advisory practice: help for companies on AI data quality, data standards, and model evaluation.

It is a static Astro site, deployed to GitHub Pages on every push to `main`.

## Edit the copy

All public sentences live in [`src/content/site.ts`](src/content/site.ts). Change the hero, the services, the point of view, and the contact lines there. The pages only render that file.

What is intentionally unspecified, and should stay that way until it is real:

- No client names, logos, or engagement counts
- No metrics, percentages, or performance claims
- No team list or biographies

Elvis Zhang is named only as the person at `elvis@covelointelligence.com`. The services describe kinds of consulting engagements in general terms. Replace that wording when the firm wants different language. Do not turn the page into a software product or a dataset catalog. The current copy says plainly that those are not for sale.

## Logo

Hand-drawn SVG, original to Covelo:

- `public/brand/mark.svg` — mark only (also copied to `public/favicon.svg`)
- `public/brand/logo.svg` — mark plus wordmark

The header uses the mark with the wordmark set in the site font. Construction notes are in [`design-system/MASTER.md`](design-system/MASTER.md).

## Stack

- Astro, static output, TypeScript
- Self-hosted fonts via Fontsource (Newsreader, Inter, IBM Plex Mono)
- Sitemap via `@astrojs/sitemap`
- `site` is `https://covelointelligence.com` (no path prefix, because of the custom domain)

## Commands

```sh
npm ci
npm run dev
npm run check
npm run build
npm run test
npm run validate
```

`npm run validate` runs diagnostics, the production build, and the homepage tests. Run it before a pull request. `npm run test` reads `dist/`, so build first if you run it on its own.

## Deploy

`.github/workflows/deploy.yml` uses the official Astro GitHub Pages workflow (`withastro/action` and `actions/deploy-pages`) on every push to `main`, and when someone runs it by hand.

`public/CNAME` contains `covelointelligence.com`. Astro copies it into the published site, which is how GitHub Pages learns the custom domain.

A repository admin still has to do three things GitHub will not infer from the workflow file alone:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.** Until this is set, the workflow cannot publish.
2. **DNS at the domain registrar**, pointing `covelointelligence.com` at GitHub Pages. For the apex domain, GitHub’s current A records are `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. A `www` host, if used, is a CNAME to `elvzhangg.github.io`.
3. **Settings → Pages → Enforce HTTPS**, after the certificate has been issued. GitHub will not serve HTTPS for the custom domain until DNS is in place and the certificate exists.

The repository has to be public, or on a plan that includes GitHub Pages for private repositories. This repository is public, so the free Pages offering applies.

Later changes should land through a branch and a pull request. The first version of the site was committed on `main` so the repository had a site to publish.
