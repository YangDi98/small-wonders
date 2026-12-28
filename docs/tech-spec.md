# Small Wonders: MVP Tech Spec

**Version:** 0.1\
**Date:** December 2026\
**Related:** `requirements.md`, `mockup.png` (visual reference)

## 1. Summary

A single-page static website with one interaction: click or tap to water a
seedling, and its leaves wiggle. No backend, accounts, or data collection.

## 2. Major decisions

| Area | Decision | Reason |
|---|---|---|
| Stack | HTML, CSS, TypeScript | One interaction does not need a UI framework |
| Build tool | Vite | Simple setup, fast static builds |
| Animation | CSS and Web Animations API | Native, smooth, no library needed |
| Artwork | Layered transparent images, compressed to WebP | Leaves and droplet can move independently |
| Drawn details | Inline SVG | Sharp at any size, very small |
| Text | Real HTML text in a self-hosted handwritten font | Accessible, sharp, no third-party requests |
| Hosting | Cloudflare free static hosting | Free, HTTPS included, room for a backend later |
| Domain | Free Cloudflare address | Custom domain can be added later |

## 3. Scene

- **Images (11):** landscape background, portrait background, mound, mouse,
  snail, stem, left leaf, right leaf, droplet, ladybug, butterfly.
- **Made in code:** title underline, dashed trail, hint arrow, motion lines,
  splash, soft shadows, favicon.
- **Responsive layout:** the background switches between landscape and portrait.
  The seedling, mouse, and snail stay visible at all supported sizes.
- Only optimized images live in the project (`src/assets/`). The original art is
  kept outside it; `npm run images -- "<art folder>"` regenerates the copies.

## 4. Interaction

1. The visitor clicks, taps, or uses the keyboard to water the seedling.
2. The droplet falls and makes a small splash.
3. The leaves wiggle from their base and settle.
4. The droplet returns. Each quick tap gets its own falling drop, and the leaves
   continue smoothly from their current angle.

The "Click to water" hint fades after the first watering. It returns on page
reload because nothing is stored.

## 5. About

The "About" link opens a small paper-style note over the dimmed scene, using the
native `<dialog>` element. It closes with the X button, Esc, or a click outside.
Its text covers the introduction and welcome message in FR-04.

## 6. Quality targets

- **Performance:** initial load under 1 MB.
- **Accessibility:** keyboard support, visible focus, readable contrast, and a
  gentler animation when reduced motion is preferred.
- **Browsers:** current Chrome, Edge, Firefox, and Safari, on mobile and desktop.
- **Privacy:** no cookies, analytics, or third-party requests.

## 7. Deferred

- Water sound and mute button.
- Custom domain.
- Shared watering and persistent growth. Cloudflare Workers with a small
  database is a likely option.
