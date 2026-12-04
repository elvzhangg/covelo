# Covelo Intelligence — design system

Visual reference for this site only. The layout, type scale, and restraint are adapted from the same family of editorial consultancy pages as Vals (white field, hairline rules, serif headlines, small tracked navigation). The palette, the logo, and the words are Covelo’s. Do not import another company’s assets or copy.

When a page-level note exists under `design-system/pages/`, it overrides this file. None exist yet. The homepage follows this file.

## Offer, stated in the interface

The hero states both lines of work in one breath. Data & Evaluation and Applied AI Research are top-level routes, shown as tabs in the header (and as a switcher under the homepage hero). The active tab uses `aria-current="page"`. The Speak note stays on the homepage and on Applied AI Research. Do not add logos, metrics, or quotes there.

Do not add pricing tables, signup forms, dashboards, or dataset browsers. Do not put a city, a country, or a person’s name on the page. The contact address is `contact@covelointelligence.com`.

## Color

| Role        | Value                    | Use                              |
| ----------- | ------------------------ | -------------------------------- |
| Background  | `#ffffff`                | Page                             |
| Wash        | `#f5f4f1`                | Contact band                     |
| Paper       | `#f3f0ea`                | Logo tile                        |
| Ink         | `#191917`                | Text, primary button             |
| Soft ink    | `#3e3b37`                | Secondary paragraphs             |
| Muted       | `#6b665f`                | Indexes, footer, secondary word  |
| Line        | `rgba(62, 59, 56, 0.14)` | Hairlines, header rule           |
| Strong line | `rgba(62, 59, 56, 0.32)` | Section breaks                   |
| Accent      | `#123c38`                | Links, logo symbol, button hover |

Accent on white is the link color. Ink on white is body text. Both need to stay at or above a 4.5:1 contrast ratio. Do not lighten the muted color for text smaller than 16px without checking.

## Type

| Role                         | Family        | Notes                                                                                     |
| ---------------------------- | ------------- | ----------------------------------------------------------------------------------------- |
| Display and manifesto        | Newsreader    | Self-hosted, variable. Headlines around weight 460, tight tracking, line-height near 1.05 |
| UI, navigation, service body | Inter         | Self-hosted, variable. Navigation is 12px with open tracking                              |
| Indexes                      | IBM Plex Mono | 01, 02, 03 only                                                                           |

Do not load fonts from a third-party CDN. Do not add a second display face.

## Layout

- Fixed header, 56px, white, one hairline underneath. Page content clears it.
- Column: `min(1120px, 100% - side margin)`. From 960px up, the column has left and right hairlines, in the manner of a ruled measure.
- Hero, then services, then point of view, then a washed contact band, then a mono footer.
- Services and manifesto lines are stacked rows with hairline dividers, not cards and not a shadow grid.
- Anchor targets use `scroll-margin-top` so the fixed header does not cover them.

## Components

- **Primary action.** Near-black button, 6px radius, 44px minimum height, white label, arrow. Hover moves the fill to the accent. The arrow nudges. `prefers-reduced-motion` removes the nudge.
- **Quiet link.** Accent color, underline on hover, used for the email address beside the button.
- **Header action.** Same “Work with us” label, smaller, also a mailto. On narrow screens the section links hide and this action stays.
- **Logo lockup.** 28px mark tile plus “Covelo” in medium Inter and “Intelligence” in a quieter weight. The word “Intelligence” drops off visually under 420px. The link’s accessible name stays “Covelo Intelligence, home”.

## Logo

Files:

- `public/brand/mark.svg` — the mark tile, also used as `public/favicon.svg`
- `public/brand/logo.svg` — mark and wordmark together

The mark is a thick circular arc, open toward the right like a cove, with a vertical bar standing in the mouth. The bar is the standard. The arc is the cove. It is drawn as geometry, not as a letter outline and not as a picture of a harbor.

Tile `#F3F0EA`, symbol `#123C38`, corner radius 12 on a 64 view box. Keep the tile when the mark is small. Do not recolor it to match a campaign, and do not replace it with a wordmark-only favicon.

The mark is original. Do not redraw it toward another firm’s monogram.

## Motion and accessibility

- Focus states are visible. Do not remove `outline` on `:focus-visible`.
- Clickable things use `cursor: pointer` and a 150–200ms color transition.
- No hover treatment may shift layout.
- Respect `prefers-reduced-motion`.
- No emoji as icons. The only icon is the arrow on the button.
- The page has one h1. Sections use h2. Each service title is an h3.

## Anti-patterns

- Invented social proof, client logos, or numbers
- Product UI for something the firm does not sell
- A second accent color used as decoration
- Purple-on-pink gradients, glassmorphism, or stock photography
- Copy written in a component instead of `src/content/site.ts`
