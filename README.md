# Danny's Apps

## LiveRelic website (`liverelic/`)

A one-page site for LiveRelic, official tour trading cards. Plain HTML, CSS and JavaScript with no build step: open `liverelic/index.html` in a browser.

To change things:
- **Waitlist sign-ups:** paste a form endpoint (for example a free Formspree form) into `WAITLIST_ENDPOINT` at the top of `liverelic/script.js`. Until then the form saves nothing.
- **1/1 tracker:** edit the `TOUR` list in `liverelic/script.js`. It currently holds example cities.
- **Animation:** `liverelic/teaser.html` is the animated tour graphic, shown in the "Watch a tour come alive" section. It also works on its own as a full page.
- **Logo:** rebuilt from the brand fonts (Titan One + Yellowtail, gold #D4AF37). `favicon.png` and `apple-touch-icon.png` are the LR icon.
