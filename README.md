# Crossfade Festival

A website for a fictional three-day hip-hop and R&B festival, built with Next.js, React, TypeScript and Tailwind CSS.

> **Concept project.** Crossfade is not a real festival, and every artist, set time and price is made up. This site was built as a web development portfolio piece; no tickets are sold.

![Home page](public/screenshot-home.png)

## What it shows

- **Poster-style lineup.** The home page is set like a gig poster: headliners at the top, then each billing tier in smaller type, generated from the same data that drives the schedule. Lines are split so no line starts with a separator, and on phones the star separators give way to plain spacing.
- **Timetable with saved sets and clash warnings.** Stages are columns and time runs down the page, with each set positioned and sized by its start and end time. Star the sets you want: they're saved to `localStorage`, a banner lists any saved sets that overlap, and a "my saved sets" view hides the rest. The selected day and filter are kept in the URL. On phones, the grid becomes a single list in time order.
- **Lineup with artist details.** Day filter, generated cover art for each artist (equalizer bars, rings or a dot grid, colored by stage), and an accessible dialog with focus management, Escape to close, and saving a set.
- **Ticket picker and demo checkout.** Pick a tier, a weekend or single-day pass, and a quantity; the order summary updates live, including fees. Checkout validates each field and ends on a ticket-stub confirmation.
- **Visitor info.** An SVG site map with a text description, travel options, what to bring and leave at home, accessibility details, and an FAQ built on native `<details>`.
- **Accessibility.** Saved state is shown with a filled star, a ring around the set and the word "Saved", never color alone. Includes a skip link, visible focus, `aria-pressed` toggles, and support for `prefers-reduced-motion`.

| Schedule with a clash | Lineup |
| --- | --- |
| ![Schedule](public/screenshot-schedule.png) | ![Lineup](public/screenshot-lineup.png) |

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Poster lineup, stages, days, ticket prices |
| `/lineup` | All artists with day filter and detail dialog |
| `/schedule` | Day-by-day timetable with saved sets and clash warnings |
| `/tickets` | Ticket picker and demo checkout |
| `/info` | Site map, travel, what to bring, accessibility, FAQ |

## Tech

- Next.js 16 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- Big Shoulders Display and Instrument Sans (self-hosted via Fontsource)
- lucide-react icons

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

The project deploys to Vercel with no configuration: import the repository and click **Deploy**.
