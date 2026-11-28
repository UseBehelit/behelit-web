# behelit.dev

The Behelit studio site and every product subdomain, served from one Next.js
deployment.

| Host | Source |
| --- | --- |
| `www.behelit.dev` (and `behelit.dev`) | `app/behelit/[lang]/` |
| `evenstate.behelit.dev` | `app/evenstate/[lang]/` (English only for now) |
| `nox`, `anchor`, `soulen`, `bonfire`, `tether`, `awaittoken` `.behelit.dev` | `app/<id>/[lang]/` |
| `kindlydie.behelit.dev` | separate Vercel project (`kindly-die`) |

```sh
npm install
npm run dev            # http://localhost:3000, http://evenstate.localhost:3000
```

## Stack

Next.js 16 (App Router), React 19, TypeScript. No client-side animation or 3D
libraries: the studio site is server-rendered HTML and CSS. Each site keeps its
own stylesheet and fonts; Tailwind is used only by the legacy legal pages.

## Editing content

**Studio copy — `content/studio.ts`.** Every word on www.behelit.dev, in
English and Turkish. Keep both locales' keys aligned; TypeScript enforces it.

**Products — `content/products.ts`.** One entry per product, in display order:
name, category and summary per locale, platform, status (`live`,
`in-development`), store link and brand colours. The studio
page (work rail and chapters) reads from it. Statuses are only `live` and
`in-development`. Keep it that way: the site never
explains store rejections or why a product was paused.

**Product sites — `content/sites/<id>.ts`.** Each product site's copy in
English and Turkish, and which legal documents it publishes. The page itself
is `components/product/ProductLanding.tsx` (shared structure) plus the site's
`app/<id>/[lang]/theme.css` (its own colours and fonts from the app's design
system) and a hero visual. Products with store screenshots show them in a
phone frame; unreleased ones use a labelled design study built in HTML in the
app's own tokens, never a mock presented as a screenshot.
`lib/product-site.tsx` holds the shared metadata, robots, sitemap and share
image.

**Images.** Product icons and screenshots are built into `public/<id>/assets/`
by `node scripts/build-product-assets.mjs <icons-dir> <shots-dir> <art-dir>`
(see the script header). Studio app icons and the studio mark are built into
`public/behelit/assets/` by `node scripts/build-studio-assets.mjs <icons-dir>`,
where `<icons-dir>` holds each product's store icon as `<id>.png`. The share
image is rendered per locale at `/behelit/assets/og/<lang>`.

### Sites and subdomains

One deployment serves the studio site and every product subdomain. The
registry in `lib/sites.ts` lists each product's host, whether its site is
ready, and which locales it publishes; `proxy.ts` reads it to route by the
HTTP `Host` header. Each product lives in `app/<id>/[lang]/` with its own root
layout, fonts and stylesheet, and its public files in `public/<id>/assets/`.

- English is the default locale and has no prefix (`nox.behelit.dev/privacy`);
  Turkish lives under `/tr`. `/en/...` redirects to the unprefixed URL.
- Internal paths (`/evenstate/...`) and the old studio legal URLs
  (`behelit.dev/nox/privacy`) redirect to the product host once its site is
  ready. Until then, the old URLs keep serving as before and the subdomain
  redirects to the studio home.
- Locally, use `http://<id>.localhost:3000`. On a dev server or a Vercel
  Preview, `?site=<id>` selects a product for the rest of the session
  (`?site=behelit` clears it). Production ignores both; previews are
  non-indexable.

Run `npm run test:routing` against a production server on port 3107. See
[the Evenstate handoff](docs/EVENSTATE.md) for that product's assets and
licenses.

## Legal pages

Each product's legal documents live in `app/<id>/[lang]/<doc>/`, English
only, styled by that product's theme (they use Tailwind against the token
names in `components/product/product.css`). App Store listings still link to
the old `www.behelit.dev/<app>/<doc>` URLs; the proxy redirects those (308) to
`https://<app>.behelit.dev/<doc>`, so the listings never need updating.

## Fonts and licences

- The Behelit mark is the original golden egg, traced to a vector in
  `assets/behelit/mark.svg` and `components/behelit/mark-path.ts`. Pages render
  it once as an SVG symbol (`MarkDefs`) and reference it with `<Mark>`.
  Favicons come from `node scripts/build-studio-assets.mjs`.
- Instrument Serif (OFL, `assets/behelit/fonts/`), Geist and Geist Mono (via
  `next/font/google`) for the studio.
- Plus Jakarta Sans (OFL, `assets/evenstate/fonts/`) for Evenstate.
- Product sites load their apps' typefaces through `next/font/google`:
  Fraunces, Manrope and IBM Plex Mono (Nox); Inter (Anchor, Tether);
  Playfair Display (Soulen); Hanken Grotesk (Bonfire); Newsreader and Geist
  (AwaitToken); JetBrains Mono for labels.
