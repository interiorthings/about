# Interior Designer Website Templates

Two ready-to-deploy single-page static websites for Interior Things (Pooja Kansara) - interior design, social media marketing and software development. **Pure HTML and CSS** — no frameworks, no build tools, no dependencies, no JavaScript. Works on GitHub Pages, GitLab Pages, Netlify, Cloudflare Pages or any static host.

## Choose a template

All templates share the Interior Things brand: the `assets/images/logo.png` wordmark, the cream / dusty rose / sage palette, and **Sofia Sans** (headings) + **Montserrat** (body). Each layout keeps its own structure so you can pick the feel that fits best.

| Folder | Layout | Best for |
| --- | --- | --- |
| `sunset-poster` | Rose, light sage & ink poster layout with an offset photo strip | Playful, sunny, editorial |
| `creative-club` | Grid-paper storefront, washi-tape offer cards & quote collage | Playful, product-led studio presentation |

Both folders are **completely self-contained** — each has its own `index.html`, `styles.css`, `assets/`, `.nojekyll` and `README.md`, with **zero JavaScript**.

Preview either from the one-page picker at [`template.html`](template.html) (the root `index.html` redirects there), by opening `<folder>/index.html` in a browser, or by running `python -m http.server 8000` in this folder and visiting `http://localhost:8000/template.html`.

## Deploy one template to GitHub Pages

1. Create a new GitHub repository.
2. Upload **the contents of one folder** (e.g. everything inside `creative-club/`) to the root of that repository — `index.html` must be at the repo root.
3. Go to **Settings → Pages → Build and deployment → Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

To use a custom domain (e.g. `www.interiorthings.com`), add a `CNAME` file containing just the domain name and configure DNS as described in GitHub's [custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

> `.nojekyll` is included in every folder so GitHub Pages serves every file as-is. To host both templates from one repo, copy a chosen folder's contents into `docs/` and set Pages source to `main` / `docs`, or make one repo per template.

## Customise a template

Every editable piece of text is marked `<!-- EDIT: ... -->` in that folder's `index.html`. Colours live in the `:root` block at the top of `styles.css`, and placeholder illustrations live in `assets/images/`.

### Brand reference

| Element | Value |
| --- | --- |
| Logo | `assets/images/logo.png` (transparent, extracted from the brand artwork) |
| Cream | `#F4F4EE` (paper), `#E9E9DF` (alt surface) |
| Dusty rose | `#CB8692` (accent), `#A45C6B` / `#7C4B57` (deep rose for text & buttons), `#F1DCE0` (soft fill) |
| Sage | `#7B886B`, `#59664C` (deep), `#BBCCAB` (light), `#E3EADC` (soft) |
| Ink | `#2E352C` (dark sage-charcoal), `#6B7366` (muted), `#D8DCD0` (line) |
| Fonts | Sofia Sans (headings), Montserrat (body) — loaded from Google Fonts |

### Replace the placeholder images

The `assets/images/*.svg` files are illustrated placeholders so each template looks complete out of the box. To use real photos: put them in that folder's `assets/images/`, then update the `src` (and `alt` text for accessibility) in `index.html`. Use `.jpg` or `.webp` for fast loading and keep similar aspect ratios to the placeholders.

### Contact details

Both folder templates use direct `mailto:`, `tel:` and social links — nothing to configure beyond replacing the sample email, phone number and Instagram/Pinterest URLs.

## Files

```
.
├── index.html                         # Redirects to template.html
├── template.html                      # One-page template picker linking to both templates
├── assets/                            # Shared brand logo and favicon for the picker
├── sunset-poster/                     # Self-contained template
├── creative-club/                     # Self-contained template
└── README.md
```
