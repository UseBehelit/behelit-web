import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, productRoutes, studioOrigin, type ProductRoute } from "./lib/sites";

/*
 * Host routing. One deployment serves the studio site and every product
 * subdomain; the HTTP Host header alone picks which (forwarded-host headers
 * are untrusted and ignored).
 *
 *   nox.behelit.dev/            → /nox/en
 *   nox.behelit.dev/tr/privacy  → /nox/tr/privacy
 *   nox.behelit.dev/en/privacy  → 308 /privacy        (default locale has no prefix)
 *   any host /nox/privacy       → 308 nox.behelit.dev/privacy  (internal paths and
 *                                  the old behelit.dev/<app>/... legal URLs)
 *   anchor.behelit.dev (not ready) → 307 www.behelit.dev
 *
 * Locally, `<id>.localhost` selects a product. On a dev server or a Vercel
 * Preview, `?site=<id>` selects one for the rest of the session (cookie);
 * `?site=behelit` clears it.
 */

const previewCookie = "behelit-site";
const sharedFiles = new Set(["/file.svg", "/globe.svg", "/next.svg", "/vercel.svg", "/window.svg"]);
const iconFiles: Record<string, string> = {
  "/favicon.ico": "icon-32.png",
  "/icon.png": "icon-32.png",
  "/apple-icon.png": "icon-180.png",
};
const unlocalized = new Set(["/robots.txt", "/sitemap.xml"]);

const byId = new Map(productRoutes.map((r) => [r.id as string, r]));
const byHost = new Map(productRoutes.map((r) => [r.host, r]));

function isLocalAllowed() {
  return !process.env.VERCEL && process.env.VERCEL_ENV !== "production";
}
function isPreviewAllowed() {
  return process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
}

/** Splits "/a/b/c" into ["a", "/b/c"]. */
function head(path: string): [string, string] {
  const match = /^\/([^/]+)(\/.*)?$/.exec(path);
  return match ? [match[1], match[2] ?? "/"] : ["", "/"];
}

/** Drops a leading default-locale segment: "/en/privacy" → "/privacy". */
function withoutDefaultLocale(path: string) {
  const [first, rest] = head(path);
  return first === defaultLocale ? rest : path;
}

function noStore(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function proxy(request: NextRequest) {
  const authority = (request.headers.get("host") ?? "").toLowerCase();
  const host = authority.replace(/:\d+$/, "");
  const url = request.nextUrl;
  const path = url.pathname;
  const localAllowed = isLocalAllowed();
  const previewAllowed = isPreviewAllowed();

  // Framework, API and public files never route by host.
  if (path.startsWith("/_next/") || path === "/api" || path.startsWith("/api/") || sharedFiles.has(path)) {
    return NextResponse.next();
  }
  const [first, rest] = head(path);
  const namespaced = byId.get(first);
  if (namespaced && rest.startsWith("/assets/")) return NextResponse.next();

  // Preview selector: ?site=<id> → cookie, then a clean URL.
  const requested = url.searchParams.get("site");
  if (previewAllowed && requested !== null) {
    const target = url.clone();
    target.searchParams.delete("site");
    const response = NextResponse.redirect(target, 307);
    if (byId.has(requested)) response.cookies.set(previewCookie, requested, { path: "/", httpOnly: true, sameSite: "lax" });
    else response.cookies.delete(previewCookie);
    return noStore(response);
  }

  // Which site does this request belong to?
  let site: ProductRoute | undefined = byHost.get(host);
  let local = false;
  let preview = false;
  if (!site && localAllowed && host.endsWith(".localhost")) {
    site = byId.get(host.slice(0, -".localhost".length));
    local = !!site;
  }
  if (!site && previewAllowed) {
    site = byId.get(request.cookies.get(previewCookie)?.value ?? "");
    preview = !!site;
  }

  // Internal namespace paths (and the old behelit.dev/<app>/... URLs) are
  // never a second copy: send them to the product's own host.
  if (namespaced?.ready && !(preview && site === namespaced)) {
    const target = new URL(`https://${namespaced.host}`);
    if (local && site === namespaced) {
      target.protocol = "http:";
      target.host = authority;
    }
    target.pathname = withoutDefaultLocale(rest);
    target.search = url.search;
    const response = NextResponse.redirect(target, 308);
    response.headers.set("X-Robots-Tag", "noindex");
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }

  if (!site) return NextResponse.next();

  if (!site.ready) {
    return noStore(NextResponse.redirect(`${studioOrigin}/`, 307));
  }

  // The default locale lives at the root, without a prefix.
  if (first === defaultLocale) {
    const target = url.clone();
    target.pathname = rest;
    return NextResponse.redirect(target, 308);
  }

  const target = url.clone();
  if (iconFiles[path]) {
    target.pathname = `/${site.id}/assets/${iconFiles[path]}`;
  } else if (unlocalized.has(path)) {
    target.pathname = `/${site.id}${path}`;
  } else if ((site.locales as readonly string[]).includes(first)) {
    target.pathname = `/${site.id}/${first}${rest === "/" ? "" : rest}`;
  } else {
    // Unknown paths reach the product's own 404, never another site's pages.
    target.pathname = `/${site.id}/${defaultLocale}${path === "/" ? "" : path}`;
  }
  const response = NextResponse.rewrite(target);
  response.headers.append("Vary", "Host");
  if (local || preview || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development") {
    noStore(response);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/).*)"],
};
