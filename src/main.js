import './style.css'

// ─── Core: Alpine.js ──────────────────────────────────────────────────────────
import Alpine from 'alpinejs'
window.Alpine = Alpine
Alpine.start()

// ─── Core: Supabase ───────────────────────────────────────────────────────────
import { supabase } from './supabase.js'
// supabase is now available for data, auth, and storage operations
// Example: const { data, error } = await supabase.from('table').select('*')

// ─── Core: Lucide Icons ───────────────────────────────────────────────────────
// Usage: add data-lucide="icon-name" to any element in your HTML
// Full icon list: lucide.dev/icons
// Example: <i data-lucide="arrow-right"></i>
//
// To keep bundle small, import only the icons this project uses:
import { createIcons, ArrowRight, ChevronDown, X, Menu, Check } from 'lucide'
createIcons({ icons: { ArrowRight, ChevronDown, X, Menu, Check } })
// Add icons here as you use them. Full list: lucide.dev/icons
// import { Plus, Search, User, ... } from 'lucide'

// ─── Opt-in: Vercel Analytics (default tracking — no cookies, no consent banner) ─
// Uncomment for any project deployed to Vercel
//
// import { inject } from '@vercel/analytics'
// inject()

// ─── Opt-in: PostHog (session recording, heatmaps, funnels — when UX matters) ──
// Uncomment when you need to understand how users interact with the UI
//
// import posthog from 'posthog-js'
// posthog.init('YOUR_POSTHOG_KEY', {
//   api_host: 'https://eu.i.posthog.com',   // EU data residency
//   session_recording: { enabled: true },
// })

// ─── Opt-in: GSAP (complex animations, scroll triggers, timelines) ────────────
// Uncomment when this project needs scroll-driven or sequenced animations
//
// import { gsap } from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// gsap.registerPlugin(ScrollTrigger)
//
// Example usage:
// gsap.from('.hero', { opacity: 0, y: 40, duration: 0.8, ease: 'power2.out' })
// gsap.to('.card', { scrollTrigger: '.card', opacity: 1, y: 0, stagger: 0.1 })

// ─── Opt-in: Motion (lightweight transitions, element entrances) ──────────────
// Uncomment when this project needs simple, modern animations
//
// import { animate, inView } from 'motion'
//
// Example usage:
// animate('.hero', { opacity: [0, 1], y: [20, 0] }, { duration: 0.5 })
// inView('.card', ({ target }) => animate(target, { opacity: [0, 1] }))

// ─── Opt-in: Masonry (variable-height grid layouts, portfolios) ───────────────
// Uncomment when this project needs a Pinterest-style image/card grid
//
// import Masonry from 'masonry-layout'
//
// Example usage:
// const grid = new Masonry('.grid', {
//   itemSelector: '.grid-item',
//   columnWidth: '.grid-sizer',
//   percentPosition: true
// })
