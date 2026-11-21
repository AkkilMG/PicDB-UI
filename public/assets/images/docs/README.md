# Docs & blog screenshots

These `.webp` files are **real screenshots of the running PikDB app**, captured
from the local dev server (`npm run dev`) at 1440×900 (and 390×844 for mobile).
They populate the images in `src/content/docs/*` and `src/content/blog/*`.

The referenced paths resolve to real captures; the `AnnotatedScreenshot`
component still renders a graceful labelled placeholder for any path whose file
is missing, so adding or replacing a shot is just dropping a `.webp` at the
matching path.

## Re-capturing

Screenshots were produced by driving the installed Chrome with a short
Puppeteer script against `http://localhost:3001`, pre-seeding `localStorage`
(`cookiesAccepted`, `policyAccepted`, `tutorial`) to dismiss the cookie/policy
banners and the first-run tutorial overlay, then writing `.webp` files straight
into `public/assets/images/{docs,blog}`. To refresh them, start the dev server,
sign in for any data-dependent screens, and re-run an equivalent capture.

## Notes

- Explanatory "markings" now live in the step text, captions, and the
  **why / how / tip** callouts rather than numbered pins (pins were removed so
  they can't misalign on full-page app screenshots).
- To list every image path the content references:

  ```bash
  grep -rhoE 'src: "/assets/images/(docs|blog)/[^"]+"' src/content \
    | sed -E 's/.*"([^"]+)".*/\1/' | sort -u
  ```
