# Interior Things — Social Media Marketing Website

Single-page static website for **Interior Things** (Pooja Kansara), a social media marketing studio offering strategy, content creation, reels, paid ads and community management. **Pure HTML and CSS** — no frameworks, no build tools, no dependencies, no JavaScript. Works on GitHub Pages, GitLab Pages, Netlify, Cloudflare Pages or any static host.

A playful storefront-style layout inspired by Ella Creative Studio: grid-paper background, rounded service cards with washi-tape dots and offset pill buttons, a blush wave into client quotes and stats, a founder signature card, and a dark closing CTA.

## Files

```
.
├── index.html      # The entire single-page website
├── styles.css      # All styling and :root brand variables
├── assets/         # logo.png, favicon.svg and placeholder SVG images
├── .nojekyll       # Tells GitHub Pages to serve every file as-is
└── README.md
```

## Deploy to GitHub Pages

This repository is already set up as a single site: `index.html` is at the root.

1. Go to **Settings → Pages → Build and deployment → Source**.
2. Choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
3. Your site will be live at `https://interiorthings.github.io/about/` within a minute or two.

To use a custom domain (e.g. `www.interiorthings.com`), add a `CNAME` file containing just the domain name and configure DNS as described in GitHub's [custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

To preview locally, run `python -m http.server 8000` in this folder and visit `http://localhost:8000/`.

## Customise

Every editable piece of text is marked `<!-- EDIT: ... -->` in `index.html`. Colours live in the `:root` block at the top of `styles.css`, and placeholder illustrations live in `assets/images/`.

### Brand reference

| Element | Value |
| --- | --- |
| Logo | `assets/images/logo.png` (transparent wordmark) |
| Cream | `#F4F4EE` (paper), `#FBFAF7` (grid-paper surface) |
| Dusty rose | `#CB8692` (accent), `#A45C6B` (deep rose for text & buttons), `#F1DCE0` / `#F7EAED` (soft fill) |
| Sage | `#7B886B`, `#BBCCAB` (light) |
| Ink | `#2E352C` (dark sage-charcoal), `#6B7366` (muted), `#D8DCD0` (line) |
| Fonts | Sofia Sans (headings), Montserrat (body) — loaded from Google Fonts |

### Replace the placeholder images

The `assets/images/*.svg` files are illustrated placeholders so the site looks complete out of the box. To use real photos: put them in `assets/images/`, then update the `src` (and `alt` text for accessibility) in `index.html`. Use `.jpg` or `.webp` for fast loading and keep similar aspect ratios to the placeholders.

### Contact details

All booking and enquiry links use direct `mailto:`, `tel:` and social links. Replace the sample email (`hello@interiorthings.example`), phone number (`+91 2345 678 901`) and Instagram/Pinterest URLs in `index.html`.
