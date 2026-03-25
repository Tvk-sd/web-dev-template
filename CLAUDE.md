# Restaurant Website — Claude Code Context

## Project
**Goal:** Personal restaurant website showcasing the menu, story, and contact/reservation info.
**Status:** Active

## Stack
- Astro (static output) + Tailwind CSS v4 + Alpine.js
- Supabase (URL: `VITE_SUPABASE_URL` in `.env`) — available for reservations/contact form if needed
- Deployed to Vercel

### Opt-ins active in this project

**Analytics** (pick one or combine):
- [ ] Vercel Analytics — default, no cookies, no consent banner → uncomment in `src/scripts/main.js`
- [ ] GA4 — bigger projects needing event tracking/funnels → uncomment in `src/layouts/Base.astro`, add Measurement ID
- [ ] PostHog — session recording, heatmaps, UX depth → uncomment in `src/scripts/main.js`, add project key

**Animation / layout:**
- [ ] GSAP — uncomment in `src/scripts/main.js`
- [ ] Motion — uncomment in `src/scripts/main.js`
- [ ] Masonry — uncomment in `src/scripts/main.js`

**Content / backend:**
- [ ] Sanity CMS — good fit if menu items need frequent updates by non-devs

## Pages
- `/` — Homepage: hero, about blurb, menu highlights, contact/hours
- `/menu` — Full menu with sections (starters, mains, desserts, drinks)

## Key files
- `src/layouts/Base.astro` — HTML shell (head, meta, fonts, Alpine init)
- `src/pages/index.astro` — homepage
- `src/pages/menu.astro` — full menu page
- `src/components/Nav.astro` — navigation
- `src/scripts/main.js` — Supabase init, Lucide icons, opt-in imports
- `src/lib/supabase.js` — Supabase client (reads from `.env`)
- `src/styles/global.css` — Tailwind entry point + custom font vars

## Fonts
- **Headings:** Playfair Display (serif, elegant)
- **Body:** Inter (sans-serif, readable)

## Run
```bash
npm install
cp .env.example .env   # fill in Supabase credentials (optional if no DB features)
npm run dev            # localhost:4321
```

## Deploy
Push to GitHub → Vercel picks it up automatically.
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel environment variables.

## Notes
- Replace all placeholder content (restaurant name, address, hours, menu items) with real details
- Add real food photography to `/public/` and reference in hero + menu sections
- Reservation form can be wired to Supabase or a third-party service (OpenTable embed, Tock, etc.)
