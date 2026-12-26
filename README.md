# Concept Design

**The website of an architecture and interior design studio in Palestine,** in English: warm cream paper, black ink and brushed gold, with sketches that turn into finished spaces. Built with React.

[**Live demo →**](https://concept-design-wheat.vercel.app)

![React](https://img.shields.io/badge/React_19-1B2A4A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-1B2A4A?style=flat-square&logo=vite&logoColor=646CFF)

![Concept Design home page](https://raw.githubusercontent.com/shefa-sarraj/shefa-sarraj/main/assets/project-concept-design.svg)

## Features

- Eight sections, each one screen tall on a laptop: Hero, About, Services, Projects, Why us, Contact, Stats and the footer
- The hero's paint roller turns a sketch into the finished room; the About tour walks from sketch to space
- Services and projects open from their first sketch to the finished picture
- A business card that turns over for the studio's details, and a letter form that is sealed when sent (sending is simulated; there is no backend)
- A walkthrough video behind the numbers, with counters that run when the section comes into view
- A separate one-column layout for phones and narrow tablets, with a full-screen menu
- Reduced motion respected: autoplay, animations and the background video stop
- Self-hosted fonts (Cormorant Garamond, Montserrat, Allura) and WebP images

## Getting started

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:5173
```

Other scripts:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Build the production site into `dist/`        |
| `npm run preview` | Serve the production build locally to test it |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run format`  | Format the code with Prettier                 |

## Project structure

```
index.html                  page shell: language, meta tags, font preloads
public/
  fonts/                    Cormorant Garamond, Montserrat, Allura (SIL Open Font License)
  redesign/                 images, sketches, the stats video and its poster
src/
  main.jsx                  entry point
  App.jsx                   the page: laptop sections in order, or the phone layout
  index.css                 fonts, colours, page base, the laptop stage
  lib/sectionLogic.js       runs each laptop section's behaviour inside React
  components/redesign/
    Hero/ About/ Services/ Portfolio/ WhyUs/ Contact/ Stats/ Footer/
                            one laptop section each: its component and its own scoped CSS
    Stage.jsx, useStage.js  draws a section on its 1440×900 board and scales it to the screen
    mobile/                 the phone layout: MobileSite.jsx, its content and styles
originals/images/           the original full-size PNG images, kept for reference
```

On a laptop each section is drawn on a 1440×900 board and scaled so it fills one screen; on wider screens its background reaches the edges. Below 900px wide the phone layout in `components/redesign/mobile/` is used instead. Text lives in each section's component, and for phones in `mobile/content.js`, so a change of wording goes in both.

## Deployment (Vercel)

The site deploys on Vercel from GitHub. `vercel.json` holds the settings, so nothing needs to be set in the Vercel dashboard:

- **Framework:** Vite
- **Install command:** `npm ci`
- **Build command:** `npm run build`
- **Output directory:** `dist`

Every push to a branch gets its own preview link; pushes to `main` update the live site.

## Performance

Lighthouse, mobile and desktop (median of 3 runs, measured locally), for the earlier designs. The redesign has not been measured yet; it adds a 10 MB background video behind the Stats section.

| Version                           | Mobile | Desktop | Mobile LCP | Page weight |
| --------------------------------- | -----: | ------: | ---------: | ----------: |
| Original HTML/CSS/JS, PNG images  |     66 |      77 |      24.8s |     5681 KB |
| Original HTML/CSS/JS, WebP images |     68 |      96 |       6.2s |      946 KB |
| React + Tailwind, previous design |     98 |     100 |       2.4s |      368 KB |

---

Made by [Shefa Al-Sarraj](https://github.com/shefa-sarraj)
