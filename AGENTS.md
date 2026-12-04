# Covelo Intelligence — working rules

Public site for Covelo Advisors Limited, under the Covelo Intelligence brand. The site is a one-page homepage. It deploys to GitHub Pages at https://covelointelligence.com.

Before editing, read `design-system/MASTER.md` and `src/content/site.ts`.

## What this site is

The public work is concrete:

- Audits of training and evaluation data
- Standards and provenance for that data
- Domain evals and benchmarks that measure a model on a team's real tasks

Describe that work directly. Do not announce that the firm advises, and do not describe the engagement instead of the work.

## Boundaries

1. Keep every public sentence in `src/content/site.ts`. Components render that file. Do not hard-code new claims in markup.
2. Do not invent clients, customer logos, metrics, percentages, case studies, headcount, or team biographies.
3. Do not add denials about software, platforms, or datasets. Describe the work.
4. The published contact is `contact@covelointelligence.com`. Do not name a person, and do not add a location.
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
