import { locales, siteUrl } from "@/lib/sites";

export const dynamic = "force-static";

export function GET() {
  const alternates = locales
    .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl("behelit", "/", l)}"/>`)
    .join("");
  const urls = locales.map((l) => `<url><loc>${siteUrl("behelit", "/", l)}</loc>${alternates}</url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
