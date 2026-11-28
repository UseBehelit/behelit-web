# behelit.dev

The Behelit studio site and every product subdomain, served from one Next.js
deployment.

| Host | Source |
| --- | --- |
| `www.behelit.dev` (and `behelit.dev`) | `app/behelit/[lang]/` |
| `evenstate.behelit.dev` | `app/evenstate/[lang]/` |
| `nox`, `anchor`, `soulen`, `bonfire`, `tether`, `awaittoken` | not built yet; redirect to the studio |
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
name, category and summary per locale, platform, status (`live`, `playable`,
`unreleased`, `shelved`, `internal`), store link and brand colours. The studio
index, featured cards and shelved section all read from it.

**Images.** App icons and the studio mark are built into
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

## Legacy legal URLs

App Store listings link to `www.behelit.dev/<app>/privacy` and similar. Those
pages live in `app/(legal)/` with a plain document layout. When a product's
own site ships with its legal pages, delete its folder there and mark it ready
in `lib/sites.ts`; the old URL then redirects to the product host.

## Fonts and licences

- Instrument Serif (OFL, `assets/behelit/fonts/`), Geist and Geist Mono (via
  `next/font/google`) for the studio.
- Plus Jakarta Sans (OFL, `assets/evenstate/fonts/`) for Evenstate.
