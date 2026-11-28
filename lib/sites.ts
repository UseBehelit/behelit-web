/**
 * The site registry: which host serves which site.
 *
 * Every product site lives in `app/<id>/[lang]/` with its own root layout,
 * fonts and stylesheet, and its public files in `public/<id>/assets/`.
 * `proxy.ts` reads this file to map a request's Host to that namespace.
 *
 * Adding a product: add an entry with `ready: false`, point the subdomain at
 * this Vercel project, build `app/<id>/[lang]/`, then flip `ready`. A host
 * whose site is not ready redirects to the studio home, so a half-built
 * subdomain never shows someone else's page.
 *
 * Kept free of imports: the proxy and the routing tests load it directly.
 */

export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const studioOrigin = "https://www.behelit.dev";

export type ProductId =
  | "evenstate"
  | "nox"
  | "anchor"
  | "soulen"
  | "bonfire"
  | "tether"
  | "awaittoken";

export interface ProductRoute {
  id: ProductId;
  /** Canonical production host. */
  host: string;
  /** Pages exist and the host should serve them. */
  ready: boolean;
  /** Locales this site publishes. The first is always `defaultLocale`. */
  locales: readonly Locale[];
}

export const productRoutes: readonly ProductRoute[] = [
  { id: "evenstate", host: "evenstate.behelit.dev", ready: true, locales: ["en"] },
  { id: "nox", host: "nox.behelit.dev", ready: false, locales: ["en"] },
  { id: "anchor", host: "anchor.behelit.dev", ready: false, locales: ["en"] },
  { id: "soulen", host: "soulen.behelit.dev", ready: false, locales: ["en"] },
  { id: "bonfire", host: "bonfire.behelit.dev", ready: false, locales: ["en"] },
  { id: "tether", host: "tether.behelit.dev", ready: false, locales: ["en"] },
  { id: "awaittoken", host: "awaittoken.behelit.dev", ready: false, locales: ["en"] },
];

export function productRoute(id: ProductId): ProductRoute {
  const route = productRoutes.find((r) => r.id === id);
  if (!route) throw new Error(`Unknown product: ${id}`);
  return route;
}

/** Absolute URL on a product's canonical host, for a locale and path. */
export function productUrl(id: ProductId, path = "/", locale: Locale = defaultLocale): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const tail = path === "/" ? (prefix ? "" : "/") : path;
  return `https://${productRoute(id).host}${prefix}${tail}`;
}

/** `generateStaticParams` for a product's `[lang]` root layout. */
export function localeParams(id: ProductId) {
  return productRoute(id).locales.map((lang) => ({ lang }));
}
