# Covelo Intelligence — working rules

Public site for Covelo Advisors Limited, under the Covelo Intelligence brand. It deploys to GitHub Pages at https://covelointelligence.com.

Before editing, read `design-system/MASTER.md` and `src/content/site.ts`.

## What this site is

Two routes, linked as the top tabs (`/data-evaluation` and `/applied-research`):

- Data and evaluation: audits of training and evaluation data, standards and provenance, evals on real tasks
- Applied AI research alignment: how a product is used, turned into research priorities, alignment targets, evaluation criteria, and go-to-market decisions

Speak is the only case study, and only as written in `src/content/site.ts`. Do not add metrics, quotes, outcomes, dates, or named people. Do not use Speak's logo or other trademarked assets.

## Boundaries

1. Keep every public sentence in `src/content/`. Components render those files. Do not hard-code new claims in markup.
2. Do not invent clients, customer logos, metrics, percentages, headcount, or team biographies. Do not add a case study the owner has not confirmed.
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
