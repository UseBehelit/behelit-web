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
  nav: { work: "Work", approach: "Approach", contact: "Contact", skip: "Skip to content", language: "Language" },
  hero: {
    eyebrow: "Independent software studio",
    title: ["Software,", "built whole."],
    lede: "Behelit designs, engineers and ships its own products: iOS apps, web and games. Each one is taken from first sketch to release in-house, without handoffs.",
    stats: [
      { value: "08", label: "products" },
      { value: "03", label: "on the App Store" },
      { value: "01", label: "playable on the web" },
      { value: "02", label: "stopped on purpose" },
    ],
  },
  selected: {
    eyebrow: "Selected work",
    title: "Three to start with.",
    visit: "Visit site",
  },
  index: {
    eyebrow: "Index",
    title: "Everything the studio has made.",
    columns: { no: "No.", product: "Product", platform: "Platform", status: "Status" },
  },
  shelved: {
    eyebrow: "Shelved",
    title: "Stopped on purpose.",
    lede: "Not everything should ship. Two products were taken far and then stopped; the reasons are part of the work.",
  },
  approach: {
    eyebrow: "Approach",
    title: "How the studio works.",
    principles: [
      {
        name: "One owner",
        body: "Product, design, engineering and release stay with one owner from start to finish. Nothing is lost in handoffs, because there are none.",
      },
      {
        name: "Finish over volume",
        body: "A product is done when its details are: onboarding, empty states, eleven languages, accessibility. Then it ships, not before.",
      },
      {
        name: "Respect for the user",
        body: "Local-first wherever it can be. No accounts, advertising or tracking that a product does not need to do its job.",
      },
      {
        name: "Know when to stop",
        body: "Cost and purpose are weighed before each next step. Shelving a product is a decision, not a failure.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Product questions, support or a conversation.",
    note: "Every message is read and answered by the studio.",
  },
  footer: {
    rights: "All rights reserved.",
    line: "Independent software studio.",
  },
  status: {
    live: "Live",
    playable: "Playable",
    unreleased: "Unreleased",
    shelved: "Shelved",
    internal: "Internal",
  } satisfies Record<ProductStatus, string>,
  appStore: "App Store",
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
  nav: { work: "İşler", approach: "Yaklaşım", contact: "İletişim", skip: "İçeriğe geç", language: "Dil" },
  hero: {
    eyebrow: "Bağımsız yazılım stüdyosu",
    title: ["Yazılım,", "bütünüyle."],
    lede: "Behelit kendi ürünlerini tasarlar, geliştirir ve yayınlar: iOS uygulamaları, web ve oyunlar. Her biri ilk eskizden yayına kadar, devir teslim olmadan stüdyo içinde yapılır.",
    stats: [
      { value: "08", label: "ürün" },
      { value: "03", label: "App Store'da" },
      { value: "01", label: "web'de oynanabilir" },
      { value: "02", label: "bilinçli olarak durduruldu" },
    ],
  },
  selected: {
    eyebrow: "Seçili işler",
    title: "Başlamak için üçü.",
    visit: "Siteye git",
  },
  index: {
    eyebrow: "Dizin",
    title: "Stüdyonun yaptığı her şey.",
    columns: { no: "No.", product: "Ürün", platform: "Platform", status: "Durum" },
  },
  shelved: {
    eyebrow: "Rafta",
    title: "Bilinçli olarak durduruldu.",
    lede: "Her şey yayınlanmamalı. İki ürün epey ilerletildi, sonra durduruldu; gerekçeleri de işin bir parçası.",
  },
  approach: {
    eyebrow: "Yaklaşım",
    title: "Stüdyo nasıl çalışır.",
    principles: [
      {
        name: "Tek sahip",
        body: "Ürün, tasarım, mühendislik ve yayın baştan sona tek bir sahipte kalır. Devir teslimde hiçbir şey kaybolmaz, çünkü devir teslim yoktur.",
      },
      {
        name: "Hacim değil, bitiş",
        body: "Bir ürün ayrıntıları bittiğinde biter: karşılama akışı, boş durumlar, on bir dil, erişilebilirlik. Ondan önce yayınlanmaz.",
      },
      {
        name: "Kullanıcıya saygı",
        body: "Mümkün olan her yerde cihazda çalışır. Ürünün işini yapması için gerekmeyen hesap, reklam ya da takip yoktur.",
      },
      {
        name: "Durmayı bilmek",
        body: "Her adımdan önce maliyet ve amaç tartılır. Bir ürünü rafa kaldırmak başarısızlık değil, bir karardır.",
      },
    ],
  },
  contact: {
    eyebrow: "İletişim",
    title: "Ürün soruları, destek ya da bir sohbet.",
    note: "Her mesaj stüdyo tarafından okunur ve yanıtlanır.",
  },
  footer: {
    rights: "Tüm hakları saklıdır.",
    line: "Bağımsız yazılım stüdyosu.",
  },
  status: {
    live: "Yayında",
    playable: "Oynanabilir",
    unreleased: "Yayınlanmadı",
    shelved: "Rafta",
    internal: "Dahili",
  },
  appStore: "App Store",
  notFound: {
    title: "Burada bir şey yok.",
    body: "Aradığın sayfa mevcut değil.",
    back: "Stüdyoya dön",
  },
};

export const studioCopy: Record<Locale, StudioCopy> = { en, tr };
