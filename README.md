# PM CSSBS Website — Svelte 5 Recreation

A modern, responsive recreation of the **পতন্ডা মঙ্গল চণ্ডী সেবা ও শিক্ষা বিকাশ সমিতি** (Patanda Mangal Chandi Seva O Siksha Bikash Samiti) website, rebuilt with **Svelte 5 (runes)**, **SvelteKit**, and **Tailwind CSS v4**.

## Features

- **Fully responsive** design with a green/gold/cream theme matching the original
- **Bengali-first** with English and Hindi translations (i18n via `src/lib/data/translations.js`)
- **All original sections**:
  - Home / Hero
  - About — education, gaushala, organic agriculture
  - School (Jyotsna Smriti Siksha Bikash Mandir) info
  - Online admission application form
  - School management admin panel (students, attendance, fees, marks, notices)
  - Online shop with product catalog & cart
  - Gaushala & self-reliance initiatives
  - 7 management departments
  - Public registration with pending approval workflow
  - Eye camp patient registration with consent
  - Staff login & daily report portal
  - Head Office review dashboard with approve/reject
  - Contact page
- **Svelte 5 runes** (`$state`, `$derived`, `$effect`) for reactive state with localStorage persistence
- Smooth transitions & crossfades via `svelte/transition`
- Accessible form inputs, focus styles, and print-friendly layout
- Noto Sans Bengali + Noto Sans web fonts

## Tech Stack

- [Svelte](https://svelte.dev) 5 (runes mode)
- [SvelteKit](https://kit.svelte.dev) with adapter-auto
- [Tailwind CSS](https://tailwindcss.com) v4
- [Vite](https://vitejs.dev)

## Getting Started

```sh
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── lib/
│   ├── data/               # translations, departments, products
│   ├── stores/             # Svelte 5 $state stores with localStorage sync
│   ├── components/
│   │   ├── ui/             # Button, Input, Card, Badge, SectionHeader
│   │   ├── layout/         # Header, Footer
│   │   └── sections/       # All page sections (Hero, About, School, etc.)
├── routes/
│   ├── +layout.svelte      # Root layout with Header + Footer + fonts
│   ├── +page.svelte        # Main page assembling all sections
│   └── layout.css          # Tailwind imports + theme variables
└── app.html                # HTML shell (lang="bn")
```

> ⚠️ **Demo note**: Data is stored in the browser's `localStorage` only (no backend). This is a frontend recreation — for production use, add a secure backend, HTTPS, password hashing, OTP, role-based permissions, and encrypted data handling as described in the original prototype's README.