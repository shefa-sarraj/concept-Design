# Concept Design

**An Arabic RTL website for an architecture and interior design studio,** with a dark, elegant look and gold accents. Built with React and Tailwind CSS.

[**Live demo →**](https://concept-design-wheat.vercel.app)

![React](https://img.shields.io/badge/React_19-1B2A4A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-1B2A4A?style=flat-square&logo=tailwindcss&logoColor=06B6D4)
![Vite](https://img.shields.io/badge/Vite-1B2A4A?style=flat-square&logo=vite&logoColor=646CFF)

![Concept Design home page](https://raw.githubusercontent.com/shefa-sarraj/shefa-sarraj/main/assets/project-concept-design.svg)

## Features

- Full right-to-left Arabic layout, responsive from phone to desktop
- Hero section with stats and clear calls to action
- Services, about, and "why us" sections with scroll-in animations
- Project gallery with category filters and a full-screen image viewer
- Animated counters and progress bars
- Contact form with validation feedback (sending is simulated; there is no backend)
- Fast: WebP images, lazy-loaded below the fold, self-hosted font, icons drawn as inline SVG

## Getting started

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:5173
```

Other scripts:

| Command           | What it does                                               |
| ----------------- | ---------------------------------------------------------- |
| `npm run build`   | Build the production site into `dist/`                     |
| `npm run preview` | Serve the production build locally to test it              |
| `npm run lint`    | Check the code with ESLint                                 |
| `npm run format`  | Format the code with Prettier (sorts Tailwind classes too) |

## Project structure

```
index.html                  page shell: language, direction, meta tags, preloads
public/
  fonts/                    Cairo font files (SIL Open Font License)
  images/hero-bg.webp       hero background, preloaded for a fast first paint
src/
  main.jsx                  entry point
  App.jsx                   the page, section by section
  index.css                 Tailwind setup: colours, fonts, animations, base styles
  components/
    layout/                 Navbar, Footer, ScrollTopButton
    sections/               Hero, About, Services, Portfolio, WhyUs, Stats, Contact
    ui/                     shared pieces: Button, Icon, Lightbox, Reveal, Section helpers
  data/                     all text content: links, services, projects, stats, contact details
  hooks/                    scroll position, active section, smooth anchor scrolling
  assets/images/            WebP images, bundled by Vite
originals/images/           the original full-size PNG images, kept for reference
```

To change text, links, or projects, edit the files in `src/data/`. The components read from there.

## Deployment (Vercel)

The site deploys on Vercel from GitHub. `vercel.json` holds the settings, so nothing needs to be set in the Vercel dashboard:

- **Framework:** Vite
- **Install command:** `npm ci`
- **Build command:** `npm run build`
- **Output directory:** `dist`

Every push to a branch gets its own preview link; pushes to `main` update the live site.

## Performance

Lighthouse, mobile and desktop (median of 3 runs, measured locally):

| Version                             | Mobile | Desktop | Mobile LCP | Page weight |
| ----------------------------------- | -----: | ------: | ---------: | ----------: |
| Original HTML/CSS/JS, PNG images    |     66 |      77 |      24.8s |     5681 KB |
| Original HTML/CSS/JS, WebP images   |     68 |      96 |       6.2s |      946 KB |
| **React + Tailwind (this version)** | **98** | **100** |   **2.4s** |  **368 KB** |

---

Made by [Shefa Al-Sarraj](https://github.com/shefa-sarraj)
