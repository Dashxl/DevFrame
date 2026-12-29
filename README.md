# DevFrame

My personal portfolio, built as an elevator ride: every section is a floor, and the doors close on the first screen and open on my work.

![DevFrame preview](docs/preview.png)

[**Live site**](https://sandro-ramirez.vercel.app)

---

## Highlights

- **A portrait taken apart.** The empty elevator, my name and my figure are three separate layers, so the name stands behind me and the cabin has depth.
- **A scroll-driven ride.** The steel doors close and open with the scroll, forwards and backwards, and the display in the navbar shows the current section.
- **Antoja, twice.** One section for the three Flutter apps, dealt like a hand of cards, and another for its website, running live inside the page.
- **CiviX over its city, Cipher AI at work.** Phones stand on a 3D map with a column of light per report, and a beam turns old code into its cleaned version.
- **English and Spanish**, and light and dark themes that never flash the wrong one on load.
- **Accessible motion.** With reduced motion there are no doors, no autoplay and no parallax; the content is the same.
- **Share-ready.** The cover image for link previews is generated at build time.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide icons · Archivo variable font · deployed on Vercel

## Getting started

**Requirements:** Node.js 20 or newer.

```bash
git clone https://github.com/Dashxl/DevFrame.git
cd DevFrame
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates the production build. |
| `npm run start` | Serves the production build. |
| `npm run lint` | Runs ESLint. |

## Configuration

| Variable | Required | Description |
| --- | :---: | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public URL of the site, used for absolute links in link previews. Defaults to `https://sandro-ramirez.vercel.app`. |

## Project structure

```text
src/
  app/
    layout.tsx             Font, metadata, and theme initialization
    globals.css            Design tokens, steel doors and motion
    opengraph-image.tsx    Link preview image, generated at build time
  components/
    sections/              Navbar, ElevatorRide and one file per section
    ui/                    ElevatorDoors, PhoneDeck, IPhone, PhoneBody, BrandPhone, LiveSite, CityPlane, CodeWipe, CurvedTicker, RollingText, toggles, Gengar
  lib/
    floors.ts              The floors: ids and names, used by the navbar
    i18n.tsx               English and Spanish
assets/                    Original portrait, fonts and images for the link preview
public/                    Images served by the site
docs/                      Preview image used in this README
```

## Design notes

Everything starts from the portrait, taken in an elevator with a cyan light on one side and a violet one on the other. Steel, cyan and violet are the site's own palette; each project then brings its own brand color to its floor. A single variable typeface, Archivo, goes from a tall, narrow display cut to normal text through its width axis.

## Author

**Sandro Ramírez** · Full Stack and Mobile Developer · [LinkedIn](https://www.linkedin.com/in/dscp-sandro-ramirez/) · [GitHub](https://github.com/Dashxl)
