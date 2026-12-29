<p align="center">
  <a href="https://concept-design-wheat.vercel.app"><img src="./docs/readme/banner.webp" width="100%" alt="Concept Design: the website of an architecture and interior design studio in Palestine. React, Vite, Arabic and English, light and dark. Shown on a laptop in English and on a phone in Arabic." /></a>
</p>

<p align="center">
  <a href="https://concept-design-wheat.vercel.app"><img src="https://img.shields.io/badge/Live%20site-Open%20it-1B2A4A?style=for-the-badge&logo=vercel&logoColor=EFE6DF&labelColor=681228" alt="Open the live site" /></a>
  <img src="https://img.shields.io/badge/React-19-1B2A4A?style=for-the-badge&logo=react&logoColor=EFE6DF&labelColor=681228" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-1B2A4A?style=for-the-badge&logo=vite&logoColor=EFE6DF&labelColor=681228" alt="Vite 8" />
</p>

https://github.com/user-attachments/assets/2ccb5ce0-84c9-4f67-8685-3d5c39a60575

<p align="center">
  <img src="./docs/readme/laptop.webp" width="100%" alt="On a laptop: the Services section in English, the hero in Arabic on the dark theme, the Why us pillars on the dark theme, and the Contact section in Arabic." />
</p>

<p align="center">
  <img src="./docs/readme/phone.webp" width="100%" alt="On a phone: the hero in English on the dark theme, the menu with a picture for each section, and the hero in Arabic." />
</p>

<p align="center">
  <img src="./docs/readme/kit.webp" width="100%" alt="Built with React 19, Vite and CSS, in Arabic and English, with a dark theme, hosted on Vercel. Self-hosted fonts, WebP images, and reduced motion respected." />
</p>

## What's in it

- **Two languages.** English and Arabic, from the switch in the header. In Arabic the laptop sections are mirrored to read right to left. Photos, numbers and phone numbers keep their own direction.
- **Two themes.** Light and dark. The site follows the device until the visitor picks one, and remembers the choice.
- **Eight sections**, each one screen tall on a laptop: Hero, About, Services, Projects, Why us, Contact, Stats and the footer.
- **Sketch to space.** In the hero a paint roller turns a sketch into the finished room, once, when the site opens. The About tour, Services and Projects open from the first sketch to the finished picture.
- **Contact.** A business card that turns over for the studio's details, and a letter form that is sealed when sent. Sending opens WhatsApp with the visitor's details and message already written, in the site's language; there is no server.
- **Stats.** A walkthrough video behind the numbers, with counters that run when the section comes into view.
- **A phone layout of its own**, used below 900px wide. Its menu shows a picture of each section and marks the one on screen.
- **Reduced motion respected.** Autoplay, animations and the background video stop.
- **Self-hosted fonts and WebP images.** Cormorant Garamond, Montserrat and Allura, with Amiri and IBM Plex Sans Arabic for Arabic text.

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
index.html                  page shell: meta tags, font preloads, language and theme before first paint
public/
  fonts/                    the site's fonts, Latin and Arabic (SIL Open Font License)
  redesign/                 images, sketches, the logo, the stats video and its poster
src/
  main.jsx                  entry point
  App.jsx                   the page: laptop sections in order, or the phone layout
  index.css                 fonts, colours for both themes, page base, the laptop stage, Arabic mirroring
  lib/
    content.js              the English text shared by the laptop sections and the phone layout
    prefs.js                language and theme: the switches, what is remembered, tr() for text
    ar.js                   the Arabic text, keyed by the English it replaces
    sectionLogic.js         runs each laptop section's behaviour inside React
  components/redesign/
    Hero/ About/ Services/ Portfolio/ WhyUs/ Contact/ Stats/ Footer/
                            one laptop section each: its component and its own scoped CSS
    Stage.jsx, useStage.js  draws a section on its 1440×900 board and scales it to the screen
    useMirror.js            turns text and photos back the right way in a mirrored Arabic board
    Prefs.jsx, Logo.jsx     the language and theme switches; the logo in each theme's colour
    mobile/                 the phone layout: MobileSite.jsx and its styles
docs/readme/                the pictures in this README
originals/images/           the original full-size PNG images, kept for reference
```

On a laptop each section is drawn on a 1440×900 board and scaled so it fills one screen. On wider screens its background reaches the edges. Below 900px wide the phone layout in `components/redesign/mobile/` is used instead.

The English text that the laptop sections and the phone layout share lives in `src/lib/content.js`: headings, buttons and labels in `TEXT`, and the lists of services, projects, numbers and contact details. Text used in one layout only stays in its component. Each English line is shown through `tr()`, which looks up its Arabic in `src/lib/ar.js`. So a change of wording goes in `content.js` once, and its Arabic in `ar.js`.

## Deployment (Vercel)

The site deploys on Vercel from GitHub. `vercel.json` holds the settings, so nothing needs to be set in the Vercel dashboard:

- **Framework:** Vite
- **Install command:** `npm ci`
- **Build command:** `npm run build`
- **Output directory:** `dist`

Every push to a branch gets its own preview link; pushes to `main` update the live site.

## Performance

Lighthouse performance, mobile and desktop (median of 3 runs, measured locally on the production build).

| Version                                  | Mobile | Desktop | Mobile LCP | Mobile page weight |
| ---------------------------------------- | -----: | ------: | ---------: | -----------------: |
| Original HTML/CSS/JS, PNG images         |     66 |      77 |      24.8s |            5681 KB |
| Original HTML/CSS/JS, WebP images        |     68 |      96 |       6.2s |             946 KB |
| React + Tailwind, previous design        |     98 |     100 |       2.4s |             368 KB |
| Redesign, first version                  |     68 |      93 |       5.7s |            6649 KB |
| Redesign, lighter video, no layout shift |     76 |     100 |       5.6s |            1401 KB |

The Stats video was 10 MB and started downloading as the page opened. It is now 2.5 MB on a laptop and 1 MB on a phone, and it loads only as you scroll near it. Visitors who ask for reduced motion never download it.

The phone's LCP is the hero's finished room. It appears fully only when the paint roller has crossed the screen, so the figure measures the opening animation rather than a slow download.

---

<p align="center">
  <a href="https://github.com/shefa-sarraj"><img src="https://img.shields.io/badge/Made%20by-Shefa%20Al--Sarraj-1B2A4A?style=for-the-badge&logo=github&logoColor=EFE6DF&labelColor=681228" alt="Made by Shefa Al-Sarraj" /></a>
</p>
