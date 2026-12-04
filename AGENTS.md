# Covelo Intelligence — working rules

Public site for Covelo Advisors Limited, the Hong Kong company behind the Covelo Intelligence brand. The site is a one-page consultancy homepage. It deploys to GitHub Pages at https://covelointelligence.com.

Before editing, read `design-system/MASTER.md` and `src/content/site.ts`.

## What this site is

Covelo is an advisory firm. The public offer is consulting on three things:

- AI data quality
- Data standards
- Model evaluation

The point-of-view section is the expertise behind that advice. It is not a product, a platform, or a catalog of datasets for sale.

## Boundaries

1. Keep every public sentence in `src/content/site.ts`. Components render that file. Do not hard-code new claims in markup.
2. Do not invent clients, customer logos, metrics, percentages, case studies, headcount, or team biographies.
3. Do not imply that Covelo sells software, a hosted platform, benchmarks as a product, or datasets. The denial already on the page should stay unless the offer itself changes.
4. Elvis Zhang is the named contact because that is whose email is published (`elvis@covelointelligence.com`). Do not add other people.
5. Do not copy text, logos, or assets from other companies, including Standard Data, Vals AI, Applied Compute, or Pipeline Lab. The mark in `public/brand/` is original. Keep it that way.
6. Follow `design-system/MASTER.md` for color, type, and layout. Do not introduce a second visual system.

## Checks

```sh
npm ci
npm run validate
```

`npm run validate` is the release gate: Astro diagnostics, the production build, and tests over the generated homepage.

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml` (the official Astro GitHub Pages action). The custom domain is `public/CNAME`. See `README.md` for the Pages and DNS steps that only a repository admin can click.
