# Amyoba Team

Studio site for [teamamyoba.com](https://teamamyoba.com/). Plain HTML, CSS, and JavaScript. No build step and no dependencies.

Settee, the app the studio is making now, lives at [settee.app](https://settee.app/).

## Local

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173).

## Publish

Upload this folder to the studio domain. Canonical URLs, Open Graph, `robots.txt`, and `sitemap.xml` use `https://teamamyoba.com`.

The contact form opens a message to `hello@teamamyoba.com`. The site does not store what people type. The address is `CONTACT_EMAIL` in `script.js`.

## Files

- `index.html` — home page
- `404.html` — missing pages
- `styles.css` — layout
- `script.js` — menu, motion, contact
- `robots.txt`
- `sitemap.xml`
- `assets/og.png` — social image, 1200×630
- `assets/favicon.svg`
- `assets/settee/` — artwork for the current app
- `assets/team/` — portraits
