import type { Locale } from "@/lib/sites";
import type { ProductStatus } from "@/content/products";

const en = {
  skip: "Skip to content",
  by: "by Behelit",
  appStore: { small: "Download on the", big: "App Store" },
  web: "Play in the browser",
  status: {
    live: "Available on iOS",
    playable: "Playable on the web",
    "in-development": "In development",
    concept: "Concept",
    private: "Private beta",
  } satisfies Record<ProductStatus, string>,
  product: "A Behelit product",
  studio: "behelit.dev",
  contact: "Contact",
  language: "Language",
  rights: "All rights reserved.",
  notFound: { title: "Nothing here.", body: "This page does not exist.", back: "Back to the start" },
  legal: { privacy: "Privacy", terms: "Terms", accountDeletion: "Account deletion" },
};

export type ShellCopy = typeof en;

const tr: ShellCopy = {
  skip: "İçeriğe geç",
  by: "Behelit'ten",
  appStore: { small: "Şuradan indirin:", big: "App Store" },
  web: "Tarayıcıda oyna",
  status: {
    live: "iOS'ta mevcut",
    playable: "Web'de oynanabilir",
    "in-development": "Geliştiriliyor",
    concept: "Konsept",
    private: "Kapalı beta",
  },
  product: "Bir Behelit ürünü",
  studio: "behelit.dev",
  contact: "İletişim",
  language: "Dil",
  rights: "Tüm hakları saklıdır.",
  notFound: { title: "Burada bir şey yok.", body: "Bu sayfa mevcut değil.", back: "Başa dön" },
  legal: { privacy: "Gizlilik", terms: "Koşullar", accountDeletion: "Hesap silme" },
};

export const shellCopy: Record<Locale, ShellCopy> = { en, tr };
