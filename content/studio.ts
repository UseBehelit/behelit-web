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
  contact: { eyebrow: "Contact" },
  status: {
    live: "Live",
    playable: "Playable",
    "in-development": "In development",
    concept: "Concept",
    private: "Private beta",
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
  contact: { eyebrow: "İletişim" },
  status: {
    live: "Yayında",
    playable: "Oynanabilir",
    "in-development": "Geliştiriliyor",
    concept: "Konsept",
    private: "Kapalı beta",
  },
  notFound: {
    title: "Burada bir şey yok.",
    body: "Aradığın sayfa mevcut değil.",
    back: "Stüdyoya dön",
  },
};

export const studioCopy: Record<Locale, StudioCopy> = { en, tr };
