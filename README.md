# zapi.one.web

The public website for **ZAPI PTY LTD** — [zapi.one](https://zapi.one). A Brisbane studio that
makes games and desktop software; this site is the storefront for both, and it hosts the support
and privacy pages that Apple requires for every app we ship.

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 3 · shadcn-style UI
primitives.

## Running it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; also type-checks
npm start        # serve the production build
npm run lint
```

Every page is statically prerendered — there is no database, no API route and no environment
variable to set.

## Layout

| Path | What is in it |
| ---- | ------------- |
| `app/page.tsx` | Home: hero, games showcase, software strip, studio, contact |
| `app/games/` | One folder per game, each with a `privacy/` page |
| `app/apps/` | Desktop software: `/apps` index, then one folder per app |
| `app/layout.tsx` | Fonts, site-wide metadata, Open Graph defaults |
| `app/globals.css` | Design tokens and the shared visual effects |
| `components/site/` | Header, footer, featured-hero carousel |
| `components/ui/` | Button, card, badge |
| `lib/games.ts` | Game catalogue — the single source of truth for games |
| `lib/apps.ts` | App catalogue — the same, for desktop software |
| `lib/site.ts` | The site's one address, `https://www.zapi.one`; canonicals and the sitemap use it |
| `lib/structured-data.ts` | schema.org data for search engines, built from the catalogues |
| `app/robots.ts`, `app/sitemap.ts` | `/robots.txt` and `/sitemap.xml`; the sitemap lists the catalogues by itself |
| `public/` | Images, grouped `games/<slug>/` and `apps/<slug>/` |

## Design system

Dark and cinematic. Space Grotesk for headings, IBM Plex Sans for body, both self-hosted through
`next/font`. Colours live as HSL custom properties in `app/globals.css`, consumed through Tailwind,
so don't hard-code a palette in a component.

Two accents carry the brand: **teal `#3FE0D0`** and **violet `#9B5CFF`**. Teal leads for games and
for Emdash, violet for software generally.

The useful utility classes, all defined in `globals.css`:

- `.glass` / `.glass-strong` — frosted panels
- `.hero-glow` — the teal and violet light blooms behind a hero
- `.bg-grid` — faint blueprint grid, masked off towards the edges
- `.text-gradient` — the teal-to-violet headline gradient
- `.ring-glow` — hairline inner ring plus a soft outer bloom, for featured surfaces
- `.card-hover` — lift, border tint and shadow on hover
- `.float-soft` / `.float-slower` / `.pulse-glow` / `.rise` — ambient motion

All motion is disabled under `prefers-reduced-motion`. Keep it that way.

## Adding a game or an app

1. Add an entry to `lib/games.ts` or `lib/apps.ts`. The `slug` determines the route.
2. Put images in `public/games/<slug>/` or `public/apps/<slug>/`.
3. Create `app/<section>/<slug>/page.tsx`. Copy the nearest existing page — they share a structure
   rather than a template, so the shape is in the file, not in an abstraction.
4. Add a `privacy/` page, and for software a `support/` page. **Apple requires a working privacy
   policy URL for every app, and a support URL.** Submission is blocked without them.
5. Link it from the footer, and from the relevant section on the home page.
6. Set `status` honestly — `coming-soon` until the app is actually live. Only add `appStore` once
   the listing exists.

## App Store pages

Each app's `privacy/` and `support/` pages are what we give Apple in App Store Connect, so they are
compliance documents, not marketing. Two rules:

- **Describe what the app really does.** The privacy policy has to match the App Privacy answers in
  App Store Connect. Emdash's policy, for instance, discloses that rendering a document which
  references a remote image causes your Mac to contact that host — because it does, even though we
  collect nothing.
- **Date them.** Change the "Last updated" line whenever the behaviour changes.

Screenshots on app pages are real captures of the shipping app, never mockups.

## Conventions

- Server components by default; only add `"use client"` where interactivity needs it
  (`components/site/featured-hero.tsx` is the example).
- Always `next/image` with explicit `width`/`height`, or `fill` inside a sized parent.
- Decorative images get `alt=""` and `aria-hidden`; meaningful ones get a real description.
- Every page exports `metadata` with its own `alternates.canonical`, and Open Graph for anything
  shareable. A game or app page also renders `<StructuredData>`.
- `npm run build` type-checks. Get it green before pushing.

## Legal

© ZAPI PTY LTD · ABN 85 694 868 481 · Brisbane, Australia. Contact `hello@zapi.one`, support
`support@zapi.one`.
