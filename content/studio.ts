/**
 * Every word on the studio site, per locale. Product data lives in
 * `content/products.ts`; components only lay this out.
 */

import type { Locale } from "@/lib/sites";
import type { ProductStatus } from "./products";

export const studio = {
  name: "Behelit",
  email: "app@behelit.dev",
  founded: 2026,
} as const;

const en = {
  meta: {
    title: "Behelit — Independent software studio",
    description:
      "Behelit designs, engineers and ships its own products: iOS apps, web and games, each taken from first sketch to release in-house.",
    ogTitle: "Software, built whole.",
  },
  nav: { work: "Work", contact: "Contact", skip: "Skip to content", language: "Language" },
  hero: { eyebrow: "Independent software studio", title: ["Software,", "built whole."] },
  work: { title: "Work" },
  manifesto: ["One studio.", "Every pixel, every line of code."],
  workHint: "Drag",
  chapters: {
    oneversusone: "One rival. One mechanic. No warm-up wasted.",
    kindlydie: "Die kindly. Then try again.",
    evenstate: "Make space for your mind and body.",
    nox: "Look up. Know what you're seeing.",
    soulen: "Write the dream down before it fades.",
    anchor: "Give your thoughts some space.",
  },
  cta: { appStore: "App Store", play: "Play now", visit: "Visit site", previous: "Previous", next: "Next" },
  marquee: ["iOS", "Web", "Games", "Design", "Engineering", "Motion", "Eleven languages", "Release"],
  contact: { eyebrow: "Contact" },
  status: {
    live: "Live",
    "in-development": "In development",
  } satisfies Record<ProductStatus, string>,
  notFound: {
    title: "Nothing here.",
    body: "The page you were looking for does not exist.",
    back: "Back to the studio",
  },
};

export type StudioCopy = typeof en;

const tr: StudioCopy = {
  meta: {
    title: "Behelit — Bağımsız yazılım stüdyosu",
    description:
      "Behelit kendi ürünlerini tasarlar, geliştirir ve yayınlar: iOS uygulamaları, web ve oyunlar; her biri ilk eskizden yayına kadar stüdyo içinde.",
    ogTitle: "Bütünüyle inşa edilmiş yazılım.",
  },
  nav: { work: "İşler", contact: "İletişim", skip: "İçeriğe geç", language: "Dil" },
  hero: { eyebrow: "Bağımsız yazılım stüdyosu", title: ["Yazılım,", "bütünüyle."] },
  work: { title: "İşler" },
  manifesto: ["Tek stüdyo.", "Her piksel, her satır kod."],
  workHint: "Sürükle",
  chapters: {
    oneversusone: "Tek rakip. Tek mekanik. Boşa ısınma yok.",
    kindlydie: "Nazikçe öl. Sonra tekrar dene.",
    evenstate: "Zihnine ve bedenine yer aç.",
    nox: "Başını kaldır. Ne gördüğünü bil.",
    soulen: "Rüyayı unutmadan yaz.",
    anchor: "Düşüncelerine biraz yer aç.",
  },
  cta: { appStore: "App Store", play: "Şimdi oyna", visit: "Siteye git", previous: "Önceki", next: "Sonraki" },
  marquee: ["iOS", "Web", "Oyunlar", "Tasarım", "Mühendislik", "Hareket", "On bir dil", "Yayın"],
  contact: { eyebrow: "İletişim" },
  status: {
    live: "Yayında",
    "in-development": "Yapımda",
  },
  notFound: {
    title: "Burada bir şey yok.",
    body: "Aradığın sayfa mevcut değil.",
    back: "Stüdyoya dön",
  },
};

export const studioCopy: Record<Locale, StudioCopy> = { en, tr };
