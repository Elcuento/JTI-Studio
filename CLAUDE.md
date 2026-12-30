# JTI Studio website

Static site on GitHub Pages (https://elcuento.github.io/JTI-Studio/), no build step: publishing = push to `main`.

- `index.html` (English text), `main.js` (Spanish strings in `ES`, keyed by `data-i18n`), `style.css`.
- Every visible text needs a `data-i18n` key and its Spanish string. Text is never baked into pictures
  (the hero title is HTML over `img/banner-night-2x.jpg`).
- A product is one `<article class="project">` in `#projects`: cover 1950x1300 (3:2), icon, tag, description, list, note.
  Do not invent prices, store links or features.
- Products: Relay Kit for Mirror; Mindforge (enemy AI plugin for Unity, marked "coming soon", not on sale).
- When an image or CSS/JS file changes, change its file name or `?v=` to get past the browser cache.
- Art was redrawn with Gemini (no text on the banner); the banner was then enlarged to 2x with FLUX.2 klein.
