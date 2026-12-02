# venkatesh.dev: Personal Portfolio

**Live:** https://venkateshsharma-portfolio.netlify.app

My personal site: featured projects, research, toolkit and contact details.

## Built with

- Plain **HTML, CSS and vanilla JavaScript**, with no frameworks and no build step
- Navy-and-mint theme with a responsive layout that works from 375 px phones to wide desktops
- A hero canvas: a 3D particle field with a travelling ECG heartbeat, drawn in plain Canvas 2D
- A typewriter intro, accessible research tabs (arrow-key support), an auto-playing project carousel and scroll reveals
- Accessibility: semantic landmarks, a skip link, visible focus rings, and `prefers-reduced-motion` support
- Performance: one compressed WebP portrait (~46 KB), an SVG favicon, system-font fallbacks and no JS dependencies

## Structure

```
index.html     Page content and sections
style.css      Design tokens, layout and responsive rules
script.js      Particle wave, typewriter, nav, tabs, carousel, reveal-on-scroll
assets/        Portrait (WebP + JPG fallback), favicon
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy

Static files, deployed on Netlify.
