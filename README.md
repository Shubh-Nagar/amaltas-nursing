# Amaltas Institute of Nursing Sciences: React website

React 18 + Vite 5 + Tailwind CSS 3 + React Router 6 conversion of `Amaltas-Nursing-Website-v2.html`.
The design, layout, text and behaviour match the source HTML. Every page was checked against it with
automated text, link and screenshot comparisons at desktop (1280px) and mobile (390px) widths.

See **MIGRATION_NOTES.md** for the comparison with the old live site (http://amaltasgroup.co.in/nursing/).
It covers missing content, data conflicts and broken links.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
npm run format     # Prettier
```

Requires Node 18+.

## Configuration (`.env`, see `.env.example`)

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_ASSET_BASE` | `/media/` | Where photos, press clippings and PDFs load from. They still live on the old server (`http://amaltasgroup.co.in/nursing/`, no HTTPS), so by default they are requested from this site's `/media/` path, which is proxied to it: by `vercel.json` on Vercel and by `vite.config.js` in `npm run dev` / `preview`. |
| `VITE_BASE` | `/` | Sub-folder the site is deployed under, e.g. `/nursing/`. |

**Before going live:** copy the `images/`, `activities/`, `news/` and `pdf/` folders from the old server into `public/`,
then set `VITE_ASSET_BASE=/` (or `/nursing/`). Otherwise all photos disappear when the old site is switched off.
Until then, hosts without the `/media/` proxy (Apache, IIS) must build with
`VITE_ASSET_BASE=http://amaltasgroup.co.in/nursing/`, and that only works if the site itself is served over plain HTTP. Browsers block
HTTP images on an HTTPS page as mixed content.

## Deploying

`npm run build`, then upload the contents of `dist/`.

- **Vercel:** `vercel.json` handles SPA routing, 301-redirects old `.asp` URLs and proxies `/media/` to the old server.
  No environment variables needed.
- **Apache / Hostinger:** `dist/.htaccess` is included. It handles SPA routing and 301-redirects old URLs
  (`about.asp` → `/about`, `photogallery.asp` → `/gallery`, …).
- **IIS (Windows Server):** `dist/web.config` does the same. It needs the IIS URL Rewrite module.
- For a sub-folder deploy, build with `VITE_BASE=/nursing/` and update `RewriteBase` / the fallback URL in those files.

## Project structure

```
src/
  main.jsx, App.jsx           router setup; route paths keep the old .asp page names
  index.css                   Tailwind + the original custom CSS (buttons, dropdown, marquee, reveal…)
  config/site.js              contact details, social links, ticker text, asset() URL helper
  data/                       navigation, events (43), leaders, programmes, gallery/news images
  hooks/                      usePageTitle, useScrollEffects, useEnquirySubmit
  components/
    layout/                   TopBar, Header (dropdowns + mobile menu), NewsTicker, Footer, ScrollManager, Layout
    ui/                       PageHero, SectionHeading, DataTable, SafeImg, ApprovalsSection
    home/                     the 9 home page sections
    events/                   EventLightbox (context + modal), EventCard
  pages/                      one component per page (22 routes)
```

## Routes

`/` · `/about` · `/detail_institution` · `/vision-mission` · `/objective` · `/chancellor` · `/chairman_msg` ·
`/principal_msg` · `/facilities` · `/curricular` · `/clinical` · `/co-curricular` · `/hostel` ·
`/academic_hospital_facilities` · `/admission` · `/courses` · `/events` · `/news` · `/gallery` · `/contact` ·
`/recognition` · `/antiragging`

Deep links work, e.g. `/courses#gnm` or `/vision-mission#vision`. Unknown URLs redirect to the home page, as in the source.

## Common edits

- **Add an event:** add an entry at the top of `src/data/events.js` (`year` must match a value in `EVENT_FILTERS`).
  The home page shows the first three automatically.
- **Ticker / contact numbers / social links:** `src/config/site.js`.
- **Menu:** `src/data/navigation.js`.

## Forms

The *Quick Enquiry* (Admissions) and *Send a Message* (Contact) forms behave as in the source HTML: they show a
thank-you alert and **do not send data anywhere**. Wire `src/hooks/useEnquirySubmit.js` to a backend or form
service before launch. You will also need to add `name` attributes to the inputs.
