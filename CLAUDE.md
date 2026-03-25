# [Project Name] — Claude Code Context

## Project
**Goal:** [One sentence: what does this project do and for whom?]
**Status:** [Active / Paused / Shipped]

## Stack
- Vite + HTML + Tailwind CSS + Alpine.js
- Supabase (URL: `VITE_SUPABASE_URL` in `.env`)
- Deployed to Vercel

### Opt-ins active in this project

**Analytics** (pick one or combine):
- [ ] Vercel Analytics — default, no cookies, no consent banner → uncomment in `src/main.js`
- [ ] GA4 — bigger projects needing event tracking/funnels → uncomment in `index.html`, add Measurement ID
- [ ] PostHog — session recording, heatmaps, UX depth → uncomment in `src/main.js`, add project key

**Animation / layout:**
- [ ] GSAP — uncomment in `src/main.js`
- [ ] Motion — uncomment in `src/main.js`
- [ ] Masonry — uncomment in `src/main.js`

**Content / backend:**
- [ ] Sanity CMS — add if content management is needed

## Key files
- `index.html` — entry point and main page structure
- `src/main.js` — Alpine init, Supabase init, opt-in imports
- `src/supabase.js` — Supabase client (reads from `.env`)
- `src/style.css` — Tailwind entry point

## Run
```bash
npm install
cp .env.example .env   # fill in Supabase credentials
npm run dev            # localhost:5173
```

## Deploy
Push to GitHub → Vercel picks it up automatically.
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel environment variables.

## Notes
[Any project-specific context, decisions, or known issues]
