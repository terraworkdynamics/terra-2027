# TerraDigitalize Dynamics – Website

Premium AI-focused technology company website for **TerraDigitalize Dynamics**, built with Next.js, Tailwind CSS, Framer Motion, and Three.js.

## Overview

- **Design**: Dark theme, gradient highlights, glassmorphism, minimal and premium
- **Animations**: Hero neural background (Three.js), scroll/hover animations (Framer Motion), animated counters, client logo carousel
- **Pages**: Home, Services, Portfolio, Blog, Case Studies, About, Contact

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Set valid Supabase credentials in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Build

```bash
npm run build
npm start
```

## Tech stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **Framer Motion** – page and component animations
- **Three.js** + **@react-three/fiber** + **@react-three/drei** – hero neural background
- **GSAP** – available for advanced animations if needed

## Structure

- `src/app/` – App Router pages (home, services, portfolio, blog, case-studies, about, contact)
- `src/components/` – Reusable sections and UI (Hero, Stats, Services, Portfolio, etc.)
- Home page composes all sections; dedicated pages use full-width section components

## SEO

- Metadata (title, description) set per page
- Semantic HTML and clear headings
- Static generation for blog and main pages
