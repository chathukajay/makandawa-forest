# Discover Makandawa — Where Nature Tells Its Story

An immersive, mobile-first digital rainforest guide to **Makandawa Forest Reserve, Kitulgala, Sri Lanka** — built for the *Wild Escape: Discover Makandawa* university tourism exhibition (visitors scan a QR code at the stall).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Requires Node.js 20+.

## Page structure (one storytelling homepage)

| # | Section | File | Motion |
|---|---------|------|--------|
| — | Preloader (leaf draws itself) | `components/Preloader.tsx` | anime.js + GSAP |
| 01 | Living hero — looping river film, glass cards, scroll zoom + contour lines | `components/HeroLiving.tsx` | GSAP ScrollTrigger |
| — | Pollen + Blue Mormon butterflies that land on the cards | `components/LivingScene.tsx` | Three.js |
| — | Numbers band | `components/Discover.tsx` (`StatsBand`) | GSAP counters |
| 01 | Discover Makandawa | `components/Discover.tsx` | clip-path reveals, parallax, anime.js contour lines |
| 02 | Biodiversity explorer + species profiles | `components/Biodiversity.tsx` | GSAP stagger, modal |
| 03 | Experiences (reserve vs wider Kitulgala) | `components/Experiences.tsx` | pinned horizontal scroll (desktop), swipe (mobile) |
| — | Packages — camping, glamping, yoga & meditation, groups | `components/Packages.tsx`, `data/packages.ts` | motion (tabs, layout, expandable cards) |
| 04 | Research & Learning Centre | `components/Research.tsx` | reveals |
| 05 | Conservation campaign + posters | `components/Conservation.tsx` | scroll-scrubbed slogan, **Three.js fireflies** |
| 06 | Did You Know? flip cards | `components/DidYouKnow.tsx` | anime.js grid stagger, CSS 3D flip |
| 07 | Wildlife quiz | `components/Quiz.tsx` | anime.js leaf burst |
| — | Gallery + lightbox | `components/Gallery.tsx` | swipe, keyboard |
| 08 | Visit & interactive map | `components/Visit.tsx`, `ForestMap.tsx` | Leaflet + OpenStreetMap |
| 09 | About the university project, closing, references | `components/About.tsx` | looping river video |

Smooth scrolling: **Lenis** (`components/providers/SmoothScroll.tsx`) driven by GSAP's ticker so every ScrollTrigger is in sync. Touch scrolling stays native on phones.

## Edit the content

All text lives in data files, separate from the UI:

- `src/data/site.ts` — copy, facts, quiz, experiences, gallery, map points, visitor guidelines, **project details**.
- `src/data/species.ts` — every species card.

Search for **`[EDIT]`** to find placeholders (group name, student names, research centre details, objectives).

### Accuracy rules used

- Each species has an `evidence` level: **reported** (named for Makandawa/Kitulgala by a cited source), **regional** (Sri Lankan wet-zone species, *not yet confirmed* here — labelled on the page) or **placeholder** (a slot for your own record).
- Conservation status shows "To be verified" wherever we couldn't confirm the current IUCN category. Check <https://www.iucnredlist.org/> before the exhibition.
- Map markers use published coordinates only (Wikipedia, KBA factsheet). No forest boundary or trails are drawn because no verified boundary data was available.
- Area figures differ between sources (1,155 ha commonly cited vs ≈192 ha in the 1903 gazette) — the page says so.

## Add your photographs

1. **Species:** put a photo in `public/images/species/` and add `photo: "/images/species/your-file.jpg"` to that species in `src/data/species.ts`. Your photo replaces the Wikipedia placeholder.
2. **Gallery:** put photos in `public/images/gallery/` and add entries with `src: "/images/gallery/your-file.jpg"` in `gallery` in `src/data/site.ts`.
3. Resize to ~1600px wide and save as `.webp` or `.jpg` (under ~400 KB each) so the site stays fast on phones.

Until then, species and heritage photos are loaded in the visitor's browser from the matching Wikipedia article (Wikimedia Commons) and credited with a link.

## The hero video

The river clip plays continuously as a seamless 7-second loop (the last second cross-fades into the first):

- `public/media/hero-1280.webm` / `.mp4` — desktop
- `public/media/hero-mobile.webm` / `.mp4` — portrait crop for phones (phones never download the desktop file)
- `public/media/hero-poster*.jpg` — first-frame posters
- `public/media/stills/` — still frames used around the site

`public/media/frames/` and `src/components/HeroScrub.tsx` belong to the old scroll-scrubbed hero and are no longer used — you can delete them.

## Deploy + QR code

1. Push the folder to a GitHub repository.
2. Import it at <https://vercel.com/new> (framework: Next.js, no settings needed).
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your live URL (used for social previews).
4. Make a QR code of the live URL for the stall, and test it on a few phones on mobile data.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · motion · anime.js · Three.js · Leaflet / react-leaflet · self-hosted fonts (Playfair Display, Manrope, Cormorant Garamond).
