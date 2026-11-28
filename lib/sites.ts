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

export type SiteId = ProductId | "behelit";

export interface SiteRoute<Id extends SiteId = SiteId> {
  id: Id;
  /** Canonical production host. */
  host: string;
  /** Pages exist and the host should serve them. */
  ready: boolean;
  /** Locales this site publishes. The first is always `defaultLocale`. */
  locales: readonly Locale[];
}

export type ProductRoute = SiteRoute<ProductId>;

/** The studio site: www.behelit.dev, and every host not listed below. */
export const studioRoute: SiteRoute<"behelit"> = {
  id: "behelit",
  host: "www.behelit.dev",
  ready: true,
  locales: ["en", "tr"],
};

export const productRoutes: readonly ProductRoute[] = [
  { id: "evenstate", host: "evenstate.behelit.dev", ready: true, locales: ["en"] },
  { id: "nox", host: "nox.behelit.dev", ready: true, locales: ["en", "tr"] },
  { id: "anchor", host: "anchor.behelit.dev", ready: true, locales: ["en", "tr"] },
  { id: "soulen", host: "soulen.behelit.dev", ready: true, locales: ["en", "tr"] },
  { id: "bonfire", host: "bonfire.behelit.dev", ready: true, locales: ["en", "tr"] },
  { id: "tether", host: "tether.behelit.dev", ready: true, locales: ["en", "tr"] },
  { id: "awaittoken", host: "awaittoken.behelit.dev", ready: true, locales: ["en", "tr"] },
];

export const siteRoutes: readonly SiteRoute[] = [studioRoute, ...productRoutes];

export function siteRoute(id: SiteId): SiteRoute {
  const route = siteRoutes.find((r) => r.id === id);
  if (!route) throw new Error(`Unknown product: ${id}`);
  return route;
}

/** Site-relative path for a locale: ("/privacy", "tr") → "/tr/privacy". */
export function localePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Absolute URL on a site's canonical host, for a locale and path. */
export function siteUrl(id: SiteId, path = "/", locale: Locale = defaultLocale): string {
  return `https://${siteRoute(id).host}${localePath(path, locale)}`;
}

/** `generateStaticParams` for a site's `[lang]` root layout. */
export function localeParams(id: SiteId) {
  return siteRoute(id).locales.map((lang) => ({ lang }));
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
