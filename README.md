# venkatesh.dev: Personal Portfolio

**Live:** https://venkateshsharma-portfolio.netlify.app

My personal site: featured projects, research, toolkit and contact details.

## Built with

- Plain **HTML, CSS and vanilla JavaScript**, with no frameworks and no build step
- Responsive bento-grid layout that works from 375 px phones to wide desktops
- Small touches: scroll-triggered reveals, a cursor spotlight on cards, animated recommendation bars and an ECG waveform, and a copy-email button
- Accessibility: semantic landmarks, a skip link, visible focus rings, and `prefers-reduced-motion` support
- Performance: one compressed WebP portrait (~46 KB), an SVG favicon, system-font fallbacks and no JS dependencies

## Structure

```
index.html     Page content and sections
style.css      Design tokens, layout and responsive rules
script.js      Reveal-on-scroll, active nav link, card spotlight, copy email
assets/        Portrait (WebP + JPG fallback), favicon
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy

Static files, deployed on Netlify.
