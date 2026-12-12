# Legora — marketing website

Marketing site for Legora, a supervised AI case operations platform for California personal injury law firms.

Visual direction follows the Legora Greek Mythology Visual Style Guide ("Modern Classical Intelligence"): ivory canvas, royal blue accent, Cormorant Garamond headlines and DM Sans body text.

## Stack

- Static HTML, CSS and vanilla JavaScript (no build step)
- [GSAP 3.12.5](https://gsap.com) + ScrollTrigger for scroll-driven motion (cdnjs)
- [Lenis 1.1.13](https://github.com/darkroomengineering/lenis) for smooth scrolling (unpkg)
- All motion is disabled under `prefers-reduced-motion`

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

- `index.html` — page structure and copy
- `styles.css` — design tokens and layout
- `main.js` — content data, rendering and animations
- `img/` — placeholder imagery cropped from the style guide moodboard. Replace with licensed, high-resolution assets before launch.

## Notes

- The pilot request form is a front-end preview only; it does not submit anywhere yet.
