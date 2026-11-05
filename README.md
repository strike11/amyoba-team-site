# Amyoba Team

Studio site for [teamamyoba.com](https://teamamyoba.com/). Plain HTML, CSS, and JavaScript. No build step and no dependencies.

Settee, the app the studio is making now, lives at [settee.app](https://settee.app/).

## Local

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173).

## Publish

Upload this folder to the studio domain. Canonical URLs, Open Graph, `robots.txt`, and `sitemap.xml` use `https://teamamyoba.com`. Publishing a Git commit alone does not deploy the site; configure hosting and point the domain to it first.

## Search launch checklist

1. Make `https://teamamyoba.com/` publicly reachable over HTTPS and return HTTP 200. Redirect the `www` version to the canonical URL (or vice versa, then update the canonical URLs here).
2. Check that `/robots.txt`, `/sitemap.xml`, and `/assets/og.png` return HTTP 200 on the same domain. Missing pages must return HTTP 404, not a 200 with the 404 design.
3. Verify the domain in [Google Search Console](https://search.google.com/search-console/), submit `https://teamamyoba.com/sitemap.xml`, and inspect the homepage URL. Domain verification requires access to DNS settings.
4. Keep product details and the sitemap modification date current when the visible page changes. Search ranking and indexing are not guaranteed by metadata alone.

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
