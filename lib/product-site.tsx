import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { ImageResponse } from "next/og";
import { product as productById } from "@/content/products";
import type { LocalizedSiteCopy } from "@/content/sites/types";
import { isLocale, siteRoute, siteUrl, type Locale, type ProductId } from "@/lib/sites";

/*
 * The per-site boilerplate every product shares: metadata, discovery files
 * and the share image. Route files stay a few lines long.
 */

const isPreview = () => process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

export function siteCopy(copy: LocalizedSiteCopy, lang: string) {
  return (isLocale(lang) && copy[lang]) || copy.en;
}

/** Root-layout metadata: icons, base URL, preview noindex. */
export function productLayoutMetadata(id: ProductId): Metadata {
  return {
    metadataBase: new URL(siteUrl(id)),
    applicationName: productById(id).name,
    icons: {
      icon: [{ url: `/${id}/assets/icon-32.png`, sizes: "32x32", type: "image/png" }],
      apple: [{ url: `/${id}/assets/icon-180.png`, sizes: "180x180", type: "image/png" }],
    },
    robots: isPreview() ? { index: false, follow: false } : undefined,
  };
}

export function productViewport(id: ProductId, scheme: "dark" | "light" = "dark"): Viewport {
  return { themeColor: productById(id).colors.ground, colorScheme: scheme };
}

/** Landing-page metadata: title, canonical, hreflang, Open Graph. */
export function productPageMetadata(id: ProductId, lang: Locale, copy: LocalizedSiteCopy): Metadata {
  const { meta } = siteCopy(copy, lang);
  const locales = siteRoute(id).locales;
  const url = siteUrl(id, "/", lang);
  const image = { url: `${siteUrl(id)}${id}/assets/og/${lang}`, width: 1200, height: 630, alt: meta.title };
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: url,
      languages:
        locales.length > 1
          ? { ...Object.fromEntries(locales.map((l) => [l, siteUrl(id, "/", l)])), "x-default": siteUrl(id) }
          : undefined,
    },
    openGraph: {
      type: "website",
      url,
      siteName: productById(id).name,
      title: meta.title,
      description: meta.description,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [image] },
  };
}

export function robotsResponse(id: ProductId) {
  return new Response(
    isPreview() ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nSitemap: ${siteUrl(id)}sitemap.xml\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}

/** Landing pages in every locale, plus English-only documents. */
export function sitemapResponse(id: ProductId, documents: readonly string[]) {
  const locales = siteRoute(id).locales;
  const alternates =
    locales.length > 1
      ? locales.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl(id, "/", l)}"/>`).join("")
      : "";
  const urls = [
    ...locales.map((l) => `<url><loc>${siteUrl(id, "/", l)}</loc>${alternates}</url>`),
    ...documents.map((d) => `<url><loc>${siteUrl(id, d)}</loc></url>`),
  ].join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}

/** 1200×630 share image: the product icon, name and hero line on its ground. */
export async function productOgImage(id: ProductId, lang: string, copy: LocalizedSiteCopy) {
  const product = productById(id);
  const text = siteCopy(copy, lang);
  const root = process.cwd();
  const [font, icon] = await Promise.all([
    readFile(path.join(root, "assets/behelit/fonts/InstrumentSerif-Regular.ttf")),
    readFile(path.join(root, `public/${id}/assets/icon-512.jpg`)),
  ]);
  const { ground, ink, accent } = product.colors;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: ground,
          color: ink,
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/jpeg;base64,${icon.toString("base64")}`} width={112} height={112} style={{ borderRadius: 26 }} alt="" />
          <span style={{ fontSize: 76 }}>{product.name}</span>
        </div>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.02, letterSpacing: -1.5, maxWidth: 980 }}>{text.hero.title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, borderTop: `2px solid ${accent}`, paddingTop: 22, opacity: 0.85 }}>
          <span>{product.kind.en}</span>
          <span>{siteRoute(id).host}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Instrument Serif", data: font, style: "normal", weight: 400 }] },
  );
}
