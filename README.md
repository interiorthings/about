# Interior Designer Website Templates

Eighteen ready-to-deploy single-page static websites for Interior Things (Pooja Kansara) - interior design, social media marketing and software development. **Pure HTML and CSS** (the full portfolio adds a little vanilla JS) — no frameworks, no build tools, no dependencies. Works on GitHub Pages, GitLab Pages, Netlify, Cloudflare Pages or any static host.

## Choose a template

All templates share the Interior Things brand: the `assets/images/logo.png` wordmark, the cream / dusty rose / sage palette, and **Sofia Sans** (headings) + **Montserrat** (body). Each layout keeps its own structure so you can pick the feel that fits best.

| Folder | Layout | Best for |
| --- | --- | --- |
| `minimal-grid` | Swiss minimal, intro + 6-photo grid + email | A clean, straightforward portfolio |
| `split-screen` | Fixed intro panel + scrolling photos | Letting images take centre stage |
| `zen-linen` | Airy centred column, 3 photos | A very quiet, elegant, low-content site |
| `editorial-magazine` | Oversized masthead + numbered works list | A magazine-like feel with a short project list |
| `dark-atelier` | Deep sage-charcoal, rose & cream, 3 tall photos | A bold, moody, luxurious impression |
| `card-brochure` | Single-screen digital business card | Minimal info — photo, name, 3 tags, contact buttons |
| `sage-terrace` | Sage & rose, overlay hero + 2-col gallery | Fresh, botanical calm |
| `cobalt-studio` | Rose & sage brutalist grid | Confident, graphic art direction |
| `blush-salon` | Rose soft, cream & sage, arched portrait frame | Refined, romantic, delicate |
| `forest-cabin` | Deep sage, cream & rose split banner | Earthy, grounded, tactile |
| `sunset-poster` | Rose, light sage & ink poster layout | Playful, sunny, editorial |
| `mono-swiss` | Cream, sage & ink typographic index | Minimal, precise, high-contrast |
| `lavender-loft` | Rose-soft, cream & sage two-column magazine | Soft, modern, airy |
| `terracotta-arch` | Rose, cream & sage arch-masked trio | Mediterranean, sculptural, warm |
| `ocean-linen` | Deep sage, light sage & cream coastal bands | Breezy, serene, refined |
| `golden-noir` | Deep sage-charcoal, rose & cream invitation | Theatrical, opulent, intimate |
| `creative-club` | Grid-paper storefront, washi-tape offer cards & quote collage | Playful, product-led studio presentation |
| *(root folder)* | Full portfolio (`portfolio.html` here) | Services, process, testimonials, filterable gallery & contact form |

The seventeen folders are **completely self-contained** — each has its own `index.html`, `styles.css`, `assets/`, `.nojekyll` and `README.md`. All seventeen folder templates have **zero JavaScript**.

Preview any of them from the one-page picker at [`template.html`](template.html) (the root `index.html` redirects there), by opening `<folder>/index.html` in a browser, or by running `python -m http.server 8000` in this folder and visiting `http://localhost:8000/template.html`.

## Deploy one template to GitHub Pages

1. Create a new GitHub repository.
2. Upload **the contents of one folder** (e.g. everything inside `card-brochure/`) to the root of that repository — `index.html` must be at the repo root.
3. Go to **Settings → Pages → Build and deployment → Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

To use a custom domain (e.g. `www.interiorthings.com`), add a `CNAME` file containing just the domain name and configure DNS as described in GitHub's [custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

> `.nojekyll` is included in every folder so GitHub Pages serves every file as-is. To host several templates from one repo, copy a chosen folder's contents into `docs/` and set Pages source to `main` / `docs`, or make one repo per template.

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

All seventeen folder templates use direct `mailto:`, `tel:` and social links — nothing to configure beyond replacing the sample email, phone number and Instagram/Pinterest URLs.

## Full root portfolio — extra details

If you choose the fuller portfolio at [`portfolio.html`](portfolio.html):

| What | Where |
| --- | --- |
| Browser title, SEO description, social preview | `portfolio.html` `<head>` |
| Studio logo | `portfolio.html` header & footer (`.brand-logo`, `assets/images/logo.png`) |
| Hero, about, services, projects, process, testimonials, contact | `portfolio.html` sections marked `<!-- EDIT: ... -->` |
| Colours & fonts | `styles.css` `:root` variables |
| Gallery lightbox | `data-title`, `data-meta`, `data-description` on each `.work-card` |
| Project categories | `data-category` must match the filter buttons (`residential`, `commercial`, `styling`) |

**Contact form on a static site:** by default it opens the visitor's email app with a pre-filled message to `data-recipient`. For direct inbox delivery, create a free [Formspree](https://formspree.io) form and paste your URL into `data-form-endpoint=""` on the `<form>` in `portfolio.html`.

## Files

```
.
├── index.html                         # Redirects to template.html
├── template.html                      # One-page template picker linking to all 18 templates
├── portfolio.html, styles.css, script.js   # Full portfolio (root)
├── minimal-grid/                      # Simple variants — each self-contained
├── split-screen/
├── zen-linen/
├── editorial-magazine/
├── dark-atelier/
├── card-brochure/
├── sage-terrace/
├── cobalt-studio/
├── blush-salon/
├── forest-cabin/
├── sunset-poster/
├── mono-swiss/
├── lavender-loft/
├── terracotta-arch/
├── ocean-linen/
├── golden-noir/
├── creative-club/
└── README.md
```
