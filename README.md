# Danny's Apps

## LiveRelic website (`liverelic/`)

A one-page site for LiveRelic, official tour trading cards. Plain HTML, CSS and JavaScript with no build step: open `liverelic/index.html` in a browser.

The site is set up as a pitch for labels: The opportunity, Phase 1 (tour cards, with an Economics calculator), Phase 2 (superfan events), and What your roster gets.

To change things:
- **Contact email:** set `CONTACT_EMAIL` at the top of `liverelic/script.js`. Until then the contact section shows a reminder.
- **Economics starting values:** edit `DEFAULTS` at the top of `liverelic/script.js` (pack price, packs per city, cities, sell-through, venue cut, cost per pack, artist and label share).
- **Animation:** `liverelic/teaser.html` is the animated tour graphic. It also works on its own as a full page.
- **Logo:** rebuilt from the brand fonts (Titan One + Yellowtail, gold #D4AF37). `favicon.png` and `apple-touch-icon.png` are the LR icon.
