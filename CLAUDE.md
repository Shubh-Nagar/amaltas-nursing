# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The website of Amaltas Institute of Nursing Sciences, Dewas, built with React 18, Vite 5, Tailwind CSS 3 and React Router 6. It is a 1:1 conversion of a single-file source design (`Amaltas-Nursing-Website-v2.html`, not in this repo) that replaces the old ASP site at http://amaltasgroup.co.in/nursing/. Keep the design, text and behaviour faithful to that source unless asked to change them. [MIGRATION_NOTES.md](MIGRATION_NOTES.md) records the content gaps, conflicting facts and broken links compared with the old site. Update it when a change resolves or affects one of its items.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # -> dist/
npm run preview    # serve the production build
npm run format     # Prettier over src/ (single quotes, printWidth 120, trailing commas)
```

Node 18+. There are no tests, no linter and no TypeScript. Use `npm run build` to check that a change compiles.

## Architecture

- **Content lives in `src/data/` and `src/config/site.js`, not in components.** Menus and footer columns (`navigation.js`; the footer's "About the Institution" column reuses `MAIN_NAV[1].children`), events (`events.js`), leaders, programmes, and gallery/press images (`media.js`). Contact details, social links, ticker text and the admission portal URL are in `config/site.js`. Pages and sections render from these arrays.
- **Images live on the old server, which has no HTTPS.** Image paths in data files are relative (for example `activities/khelo/7.jpeg`) and must go through `asset()` from `config/site.js`. By default that builds `<BASE_URL>media/<path>`, and `/media/*` is proxied to `http://amaltasgroup.co.in/nursing/*`: by `vercel.json` in production and by the `server`/`preview` proxy in `vite.config.js` locally. This is what lets photos load on the HTTPS (Vercel) site without being blocked as mixed content. `VITE_ASSET_BASE` overrides the base. Only `src/assets/` (logo, hero image) is bundled. Use `SafeImg` for remote images: it hides the image, or with `hideParent` its card, if the image fails to load.
- **Routing:** `App.jsx` puts every route under `Layout` (TopBar, Header, NewsTicker, `<main>`, Footer). Route paths keep the old `.asp` page names (`/chairman_msg`, `/detail_institution`, …) so that `vercel.json` (Vercel), `public/.htaccess` (Apache) and `public/web.config` (IIS) can 301-redirect old URLs and provide the SPA fallback. When you add or rename a route, update all three. Unknown paths redirect to `/`. The three leadership-message routes share `MessagePage` via a `slug` prop. `BrowserRouter` uses `import.meta.env.BASE_URL`, set from `VITE_BASE` in `vite.config.js`, for sub-folder deploys.
- **Cross-cutting behaviour in `Layout`:**
  - `ScrollManager` scrolls to `#hash` targets (deep links like `/courses#gnm`) or to the top on navigation.
  - `useScrollEffects(pathname)` drives all scroll animation. It automatically tags the content of every `<section>` in `<main>`: each block in the section container, or each item of a `grid` / `columns-*` / `space-y-*` layout, which are staggered. It then reveals them as they scroll into view (photos zoom, 2-column halves slide in from the sides) and strips the classes afterwards. Sections marked `data-hero` are skipped; sections that already contain `.rv` elements keep their own tagging. Elements with `data-parallax` (banner photos) move with scroll, and `.scroll-progress` is the top progress bar. Reveals use the CSS `translate`/`scale` properties, not `transform`, so they do not clash with hover effects. Everything is off under `prefers-reduced-motion`.
  - `EventLightboxProvider` wraps the whole app. Any component can call `useEventLightbox()(index)` to open the event viewer, where `index` is a position in `EVENTS`.
  - Each page calls `usePageTitle('…')` to set `document.title`.
- **Events:** `EVENTS` is ordered newest first. The home page shows the first three. Each event's `year` must be one of `EVENT_FILTERS`, which drives the Events page filter buttons. An event's write-up, PDF reports and photo album live in `src/data/eventDetails.js`, keyed by the event's cover `image` path. If you change an event's `image`, change its key there too, or the viewer falls back to showing only the cover photo.
- **Other long-form content** imported from the old site: hospital tables and photos are in `src/data/hospital.js`, and the course eligibility and document lists (shown in expandable panels on `/courses`) are in `src/data/courseEligibility.js`.
- **Styling:** the theme in `tailwind.config.js` mirrors the source's Tailwind CDN config: `forest` and `gold` colours, `ivory`, `slate`, and the `font-display` (Fraunces) and `sans` (Inter) fonts. Custom classes ported from the source, such as `gold-btn`, `green-btn`, `nav-link`, `dropdown`, `marquee`, `lift`, `glass`, `flink` and `rv`, are in `src/index.css`.
- **Forms do not submit anywhere.** `useEnquirySubmit` only shows a thank-you `alert`, as the source did. The inputs also have no `name` attributes yet.

## Deploying

`npm run build` and upload `dist/`. `.htaccess` and `web.config` are copied from `public/`. For a sub-folder deploy, build with `VITE_BASE=/nursing/` and update `RewriteBase` and the fallback URL in both files. Before the old server goes offline, copy its `images/`, `activities/`, `news/` and `pdf/` folders into `public/` and set `VITE_ASSET_BASE=/` (see `.env.example`).
