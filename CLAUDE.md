# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Landing page for **MeuGrana**, an iOS finance app (parcelas/financas). Astro static site hosted on GitHub Pages at meugrana.12f.dk.

App Store: https://apps.apple.com/app/id6759177555?ct=site-meugrana&pt=127521693&mt=8 (`ct` scheme lives in `src/consts.ts`: `site-meugrana` for site chrome, `blog-<slug>` truncated to 40 for posts, `llms-meugrana` for `/llms.txt` and `/ai.txt`)

## Development

Astro 5 static build, managed with **pnpm** (same stack as the sister sites `~/Git/home-stories.12f.dk` and `~/Git/event-stories.12f.dk`).

**Run locally:**
```bash
pnpm install
pnpm dev        # http://localhost:4321
```

**Build & preview:**
```bash
pnpm build      # outputs to dist/
pnpm preview
```

**Deploy:** Push to `main` — `.github/workflows/deploy.yml` builds and deploys to GitHub Pages (custom domain via `public/CNAME`). PRs are build-checked by `.github/workflows/ci.yml`.

## Architecture

```
astro.config.mjs            # site URL, build.format:'file' (keeps *.html URLs)
src/
  consts.ts                 # SITE, App Store URL/badge constants
  data/paginas.ts           # list of calculators + app pages: titles, links, dates
  lib/                      # calculator maths (calc.ts), formatting, result HTML, form wiring
  layouts/PaginaLayout.astro # shell of those pages (FAQ, JSON-LD, related links)
  layouts/Layout.astro      # shared head (meta, favicons, stylesheet, Umami)
  components/               # Navbar, Hero, Features, Screenshots, Premium,
                            #   DownloadCta, Footer
  pages/
    index.astro             # landing page (+ SoftwareApplication JSON-LD)
    privacy-policy.astro    # bilingual PT/EN privacy policy
    404.astro               # standalone error page
    llms.txt.ts             # generated /llms.txt (GEO facts + blog index)
    ai.txt.ts               # generated /ai.txt (short citation fact sheet)
    <slug>/index.astro      # one per entry in data/paginas.ts, served at /<slug>/
    calculadoras/index.astro # hub of the calculators
    sitemap.xml.ts          # sitemap, including blog covers
public/                     # copied verbatim into dist/
  CNAME                     # GitHub Pages custom domain
  css/style.css             # all styles (CSS custom properties)
  js/main.js                # scroll animations, mobile nav, sticky download
  images/screenshots/       # pt-BR/ (1-5.png)
  robots.txt
```

**Important:** `build.format: 'file'` in `astro.config.mjs` makes `src/pages/foo.astro` emit `/foo.html` so URLs from the pre-Astro site keep working. Keep this until redirects are set up.

### Language

The site is **pt-BR only**: the app is for Brazil. Do not add a language switch. The old one translated the page for any non-Portuguese browser, and Googlebot is one, so Google saw an English homepage (#96). The privacy policy keeps its English legal text.

### Search landing pages

Calculators and app pages live in `src/data/paginas.ts` (title ≤ 60, description ≤ 160, related pages, blog posts). A new entry plus `src/pages/<slug>/index.astro` reaches the hub, footer, homepage, matching posts, `sitemap.xml` and `llms.txt` by itself. Set `atualizado` when the text changes.

**Every January:** update the INSS and IRRF tables in `src/lib/calc.ts` (`ANO_TABELAS`), their tests, and the table on `/calculadora-salario-liquido/`.

### Analytics (Umami)

`Layout.astro` loads Umami on the production domain only (`data-domains`), then `js/track.js`. No event carries what a visitor types.

| Event | Data | Meaning |
|---|---|---|
| `app-store-click` | `placement` | Click on an App Store link |
| `app-store-visto` | `placement` | That button was on screen (once per page view): clicks ÷ views |
| `calculadora-inicio`, `calculadora-resultado` | `calculadora` | First edit; valid result after 1.5 s without typing |
| `calculadora-click`, `blog-click` | `placement` | Click on a call to action that leads there |
| `link-interno`, `link-externo` | `destino` | Link in the page content |
| `rolagem` | `ate` | 25, 50, 75, 100% of the content seen |
| `leitura-30s` | | 30 s with the tab visible |
| `faq-aberta` | `pergunta` | FAQ item opened |
| `barra-fechada`, `email-click` | | Download bar dismissed; mail link |
| `erro-404` | `caminho`, `origem` | Broken URL and where it came from |

Page views, referrers, UTM tags and Core Web Vitals are automatic. The desktop QR code uses the App Store campaign `site-qr`.

### CSS Design System

Brand colors defined as CSS custom properties in `public/css/style.css`:
- `--brand-green: #006B4F` (primary)
- Semantic colors: income green, installment blue, warning orange, expense red
- Mobile-first responsive breakpoints: 375px, 768px, 1024px, 1400px

### Scroll Animations

Uses IntersectionObserver for fade-in effects. Respects `prefers-reduced-motion`.

## Testing

`tools/test_app_store_links.py` guards three things (12fdk/meugrana#394): every App Store link carries `ct=` **and** `pt=127521693` (without `pt`, App Store Connect cannot attribute web downloads), the layout has the `apple-itunes-app` Smart App Banner, and every prose price matches `PRICE_DISPLAY_*` in `src/consts.ts` (prices live in `src/data/faq.ts` and `src/consts.ts`). Other automated tests are for the blog job's tools — the topic digest (`tools/reddit-topics.py`) and the cover post-process (`scripts/gen_blog_covers.py --publish`, needs Pillow). unittest, no network:

```bash
python3 -m unittest discover -s tools -p 'test_*.py'
```

After a build, `python3 tools/check_dist.py` checks every page: language, one h1, links, anchors, image sizes, JSON-LD, canonical and sitemap. `node --test tools/calc.test.ts` tests the calculator maths. CI runs all of these. The Hermes blog job builds with **npm** (no pnpm in its container); its brief is `scripts/BLOG_POST_PROMPT.md`. For the site itself, manually verify:
- Mobile and desktop viewports
- iOS Safari (primary target audience)

## Task tracking

All work is tracked in GitHub issues (`gh issue list`). The roadmap epic is issue #14.
