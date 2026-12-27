# Nandan Kumar C.R — Portfolio

Minimalist personal portfolio built with React, TypeScript, Framer Motion, and GSAP, deployed on Cloudflare Pages.

- **Live:** https://nandan-portfolio.pages.dev

---

## Killing AI Slop — What Was Changed

This site was redesigned to strip out generic template filler, artificial copy, and decorative bloat in favor of a fast, Swiss-minimalist developer portfolio:

1. **Removed Filler & Unwanted Sections**
   - Deleted the Books, Movies, Anime, and Watch Picker sections.
   - Removed school/Pre-University/Class X history and the separate "Tools & Technologies" section—each project's real tech stack now lives directly under that project.
   - Removed repetitive section numbering (`01 /`, `02 /`, etc.) and instructional subtitles (`Click any row for architecture & links.`).
   - Simplified the browser tab title to `Nandan Kumar C.R`.

2. **Authentic Content & Real Projects**
   - Replaced placeholder copy with your own intro and live **Mysuru · IST** clock.
   - Featured your top 3 real builds in [src/data/content.ts](src/data/content.ts):
     - **UNFAIR — Placement Calendar 2027** (`Next.js`, `TypeScript`, `Tailwind CSS`, `Cloudflare Workers`, `D1`)
     - **VoiceNotes** (`TypeScript`, `React`, `Node.js`, `ffmpeg-static`)
     - **Habit Tracker** (`React`, `JavaScript`, `Express`, `MongoDB`, `Mongoose`, `Google OAuth`)
   - Replaced the unfinished PDF resume links with a clean **Resume dropping soon** page ([src/components/ResumeSoon.tsx](src/components/ResumeSoon.tsx)).

3. **Restrained Swiss-Minimalist Design**
   - Monochrome palette with persisted light/dark mode (`localStorage`), `Inter` + `DM Mono` typography, and `1px` hairline borders—no neon gradients, heavy shadows, or decorative card clutter.
   - Re-cropped the circular avatar and generated transparent-corner PNG favicons + `favicon.ico` from `public/profile.jpg` to eliminate baked-in black square corners.

4. **Features Implemented**
   - **Section Transitions:** GSAP `ScrollTrigger` section, card, and list-row reveals ([src/animations.ts](src/animations.ts)) plus `AnimatePresence` transitions on [src/components/QuoteRotator.tsx](src/components/QuoteRotator.tsx) and [src/components/MediaShowcase.tsx](src/components/MediaShowcase.tsx).
   - **Page Transitions:** `AnimatePresence` (`mode="wait"`) view transitions across `Overview`, `Work`, and `Resume` in [src/App.tsx](src/App.tsx), synced with `#hash` URLs and browser Back/Forward navigation.
   - **Parallax:** Scroll-linked `useScroll` + `useTransform` parallax on the hero avatar and coordinates in [src/components/Hero.tsx](src/components/Hero.tsx) and on the showcase frame in [src/components/MediaShowcase.tsx](src/components/MediaShowcase.tsx) (`prefers-reduced-motion` aware).
   - **Scroll Animations:** Top scroll-progress hairline in [src/components/Navbar.tsx](src/components/Navbar.tsx) and GSAP `ScrollTrigger` stagger/reveal animations in [src/animations.ts](src/animations.ts).
   - **Cursor Interactions:** Fine-pointer [src/components/CustomCursor.tsx](src/components/CustomCursor.tsx) with contextual `data-cursor` labels (`Explore`, `View`, `Inspect`, `Copy`, `Next`, `Switch`, `Open ↗`).
   - **Media Showcase:** Auto-cycling (`5.5s`, pauses on hover or `Live` mode) showcase in [src/components/MediaShowcase.tsx](src/components/MediaShowcase.tsx) with blur/slide/fade transitions, gliding `layoutId` tab highlight, `UI` / `Live` iframe preview toggle, and [src/components/ProjectModal.tsx](src/components/ProjectModal.tsx) inspection.
   - **Micro-Interactions:** Spring-based [src/components/Magnetic.tsx](src/components/Magnetic.tsx) buttons, copy-email feedback in [Hero.tsx](src/components/Hero.tsx) & [Contact.tsx](src/components/Contact.tsx), shared `layoutId` navbar pill, theme toggle, and `Ctrl/Cmd + K` [src/components/CommandPalette.tsx](src/components/CommandPalette.tsx).

---

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 8
- **Animation:** Framer Motion, GSAP (`ScrollTrigger`)
- **Icons:** Lucide React
- **Hosting:** Cloudflare Pages (`nandan-portfolio.pages.dev`)

---

## Project Structure

```text
my-portfolio/
├── public/                 # Profile image, transparent circular favicons, favicon.ico, webmanifest
├── src/
│   ├── components/
│   │   ├── CommandPalette.tsx
│   │   ├── Contact.tsx
│   │   ├── Currently.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Hero.tsx
│   │   ├── Magnetic.tsx
│   │   ├── MediaShowcase.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Projects.tsx
│   │   ├── QuoteRotator.tsx
│   │   └── ResumeSoon.tsx
│   ├── data/content.ts     # Profile, currently items, quotes, and projects
│   ├── animations.ts       # GSAP ScrollTrigger setup
│   ├── App.tsx             # Hash routing, theme state, page transitions
│   ├── App.css             # Component & layout styles
│   └── index.css           # Design tokens & theme variables
└── index.html              # Metadata, Open Graph tags, favicons
```

---

## Commands

Run from `my-portfolio/`:

```powershell
# Start local dev server
npm.cmd run dev

# Type-check & production build
npm.cmd run build

# Lint
npm.cmd run lint

# Deploy to Cloudflare Pages
npx.cmd wrangler pages deploy dist --project-name nandan-portfolio --branch main
```
