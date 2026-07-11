# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project overview

A bilingual (EN/FR) marketing/portfolio site for the artist Hamed Ouattara ("Studio Hamed Ouattara"), built with Next.js App Router. There is no CMS, database, or backend — every page is static content baked into TSX files. Purchases are not handled on this site; it links out to a separate, still-live Shopify storefront (`studiohamedouattara.com`) and to email/WhatsApp for acquisition enquiries.

## Commands

- `npm run dev` — start the dev server (Turbopack, default in Next 16)
- `npm run build` — production build (Turbopack)
- `npm run start` — serve the production build
- `npm run lint` — ESLint via the flat config (`eslint.config.mjs`); there is no `next lint` in Next 16
- No test framework is configured (no Jest/Vitest/Playwright/testing-library) — don't invent test commands.

`npm run lint` currently reports one **error** (a `react-hooks/set-state-in-effect` violation), not just warnings — it comes from `app/press/press_page_fixed.tsx`, a dead file (see below), not from an active route.

## Architecture

### Routing

App Router, all top-level, no dynamic segments, no route handlers, no `middleware`/`proxy`:
`/`, `/about`, `/contact`, `/exhibitions`, `/press`, `/works`.

`/exhibitions` exists and builds, but `components/Nav.tsx` does not link to it — it's only reachable via a direct link or a CTA elsewhere on the site. Don't assume every route is in the nav.

### Rendering pattern

Almost every page and component is a Client Component (`"use client"`). There is no server-side data fetching, no Server Actions, no API routes — content is static, hardcoded as literal TS objects/arrays directly inside each page file (e.g. the `bolibana`/`furniture`/`canvas` arrays in `app/works/page.tsx`, `pressItems` in `app/press/page.tsx`, the timeline in `app/about/page.tsx`). To edit content, edit those literals in place; there's no data layer to route around.

### Internationalization

`app/context/LanguageContext.tsx` is a hand-rolled `Lang = "EN" | "FR"` React Context (`useState`, no persistence, no URL locale segments, no next-intl/next-i18next). All copy for the whole site lives in one `Translations` type plus `T.EN` / `T.FR` records in that single file. `LanguageProvider` wraps everything in `app/layout.tsx`; components read strings via `useLanguage()`. Adding a new string means adding a key to `Translations` and to both `T.EN` and `T.FR`.

### Global chrome

`app/layout.tsx` nests every route as: `LanguageProvider` → `StoreBanner` (top announcement bar) → `Nav` (`components/Nav.tsx`) → page content → `Footer` (`app/components/Footer.tsx`). Fonts are Playfair Display + DM Sans loaded via `next/font/google` and exposed as CSS variables (`--font-playfair`, `--font-dm-sans`), mapped to Tailwind's `--font-display`/`--font-body` tokens in `app/globals.css`. Metadata (`title`/`description`) is set once in the root layout only — no page defines its own `metadata`/`generateMetadata`, so per-route SEO metadata isn't wired up.

### Styling

Tailwind v4, CSS-first config in `app/globals.css` (`@theme inline` block defining `--color-gold`, `--color-cream`, `--color-mid`, etc.). Pages mix Tailwind utility classes with large blocks of raw inline `style={{...}}` objects (grids, gradients, clamp() sizing) rather than utilities — follow whichever pattern the surrounding code in a given page already uses rather than introducing a third approach.

### Images

Two sources, both rendered via plain `<img>` (not `next/image`, hence the `@next/next/no-img-element` lint warnings throughout):
- Local files in `public/images/`.
- Remote images on Shopify's CDN (`cdn.shopify.com/s/files/1/0713/7817/4110/files/...`).

`next.config.ts`'s `images.remotePatterns` only allowlists `studiohamedouattara.com` — this is unused today since nothing actually uses `next/image` for a remote source; don't assume it governs the Shopify CDN `<img>` usage.

### Legacy Shopify-store remnants

- `next.config.ts` `redirects()` sends old Shopify paths (`/products/:slug`, `/collections/*`) to `/works`.
- `StoreBanner` announces the on-site store is unavailable and links to email/WhatsApp and to individual work pages on the external Shopify store.
- `fix_sho.py` (repo root) is a one-off Python script that was used to patch hardcoded links/dates inside `app/about/page.tsx` and `app/press/page.tsx`. It's a scratch tool, not part of the build/runtime — it's not idempotent-safe to rerun blindly against already-patched files.

### Known stray/dead files

These are not part of any route — App Router only resolves `page.tsx`/`layout.tsx` by exact filename, so these are leftovers, not alternate live code:
- `app/context/LanguageContext.tsx.bak` — a stale, older copy of `LanguageContext.tsx` missing the "store unavailable" banner strings.
- `app/press/press_page_fixed.tsx` — a much larger (542-line) draft of the press page with scroll-reveal animation logic; unused, and currently the sole source of the lint **error** mentioned above. If asked to fix lint, prefer confirming with the user whether to delete this file outright rather than fixing dead code in place.

## Next.js 16.2.4 — differs from training data

Per `AGENTS.md`, read the bundled docs in `node_modules/next/dist/docs/` before making framework-level changes; this pinned version postdates most training data. Changes relevant to this codebase:
- Turbopack is the default bundler for both `next dev` and `next build` — no `--turbopack` flag needed (confirmed in this repo's build output).
- `next lint` was removed; linting goes through the ESLint CLI directly using flat config.
- `cookies`/`headers`/`params`/`searchParams` are fully async-only now — not currently exercised anywhere in this repo (no page reads `params`/`searchParams`), but relevant the moment a dynamic route is added.
- `images.domains` is deprecated in favor of `images.remotePatterns` (this repo already uses the latter correctly).
- `middleware.ts`/`middleware()` is renamed to `proxy.ts`/`proxy()` — not used in this repo.
