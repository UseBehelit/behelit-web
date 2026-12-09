/**
 * Every Behelit product, in the order the studio presents them.
 *
 * The studio site renders this list; product sites read their own entry for
 * store links and status. Copy is per locale; anything that does not change
 * between languages (names, links, colours) is not.
 *
 * Tone: present every product on its strengths. Status labels stay neutral
 * (live, in development); the site never explains store
 * rejections, why a product was paused, or internal business decisions.
 */

import type { Locale, ProductId } from "@/lib/sites";

export type ProductStatus = "live" | "in-development";

type Localized = Record<Locale, string>;

export interface Product {
  id: ProductId | "kindlydie" | "oneversusone";
  name: string;
  /** Category, a few words. */
  kind: Localized;
  /** One or two sentences for the index. */
  summary: Localized;
  platform: string;
  status: ProductStatus;
  /** Short qualifier shown with the status. */
  statusNote?: Localized;
  year: number;
  /** Where the product lives on the web. */
  url: string;
  appStore?: string;
  /** Brand colours from the product's own design system. */
  colors: { ground: string; ink: string; accent: string };
  featured?: boolean;
}

export const products: readonly Product[] = [
  {
    id: "oneversusone",
    name: "OneVersusOne",
    kind: { en: "1v1 duel and warm-up arena", tr: "1v1 düello ve ısınma arenası" },
    summary: {
      en: "Twelve arenas built on single mechanics: flicks, parries, peeks, quickdraws. Find a rival in seconds and warm up before the real match, right in the browser.",
      tr: "Tek bir mekaniğe odaklanan on iki arena: flick, parry, peek, quickdraw. Saniyeler içinde rakip bul, asıl maçtan önce tarayıcıda ısın.",
    },
    platform: "Web",
    status: "live",
    year: 2026,
    url: "https://www.oneversus.one",
    colors: { ground: "#050506", ink: "#F4F4F2", accent: "#FF2A2A" },
    featured: true,
  },
  {
    id: "soulen",
    name: "Soulen",
    kind: { en: "AI dream journal", tr: "Yapay zekâ destekli rüya günlüğü" },
    summary: {
      en: "A dream journal that reads back what the night left behind. The studio's most crafted interface: obsidian ground, ember gold, editorial type.",
      tr: "Gecenin geride bıraktığını okuyan bir rüya günlüğü. Stüdyonun en özenli arayüzü: obsidyen zemin, kor altını, editoryal tipografi.",
    },
    platform: "iOS",
    status: "in-development",
    year: 2026,
    url: "https://soulen.behelit.dev",
    colors: { ground: "#080604", ink: "#F5EBDD", accent: "#F59E0B" },
    featured: true,
  },
  {
    id: "evenstate",
    name: "Evenstate",
    kind: { en: "Daily calm for mind and body", tr: "Zihin ve beden için günlük denge" },
    summary: {
      en: "Brain and Body routines, guided relief for difficult moments, and progress you can see. Everything stays on the device; no account.",
      tr: "Beyin ve Beden rutinleri, zor anlar için rehberli rahatlama ve görünür ilerleme. Her şey cihazda kalır, hesap gerekmez.",
    },
    platform: "iOS",
    status: "live",
    year: 2026,
    url: "https://evenstate.behelit.dev",
    appStore: "https://apps.apple.com/us/app/evenstate-daily-calm/id6819051756",
    colors: { ground: "#FCF9F3", ink: "#1C1C18", accent: "#385C4B" },
    featured: true,
  },
  {
    id: "kindlydie",
    name: "Kindly Die",
    kind: { en: "Gothic survivors roguelite", tr: "Gotik survivors roguelite" },
    summary: {
      en: "Dodge, build your abilities, climb the rounds. A 3D action roguelite that runs in the browser, with nothing to install.",
      tr: "Kaç, yeteneklerini kur, raundları tırman. Tarayıcıda çalışan, kurulum gerektirmeyen 3D aksiyon roguelite.",
    },
    platform: "Web",
    status: "live",
    year: 2026,
    url: "https://kindlydie.behelit.dev",
    colors: { ground: "#110B1D", ink: "#F4F0FF", accent: "#A98AFF" },
    featured: true,
  },
  {
    id: "nox",
    name: "Nox",
    kind: { en: "Star map and night sky", tr: "Yıldız haritası ve gece gökyüzü" },
    summary: {
      en: "Look up and know what you are seeing. Sky positions are calculated on the device, in eleven languages, free and without accounts.",
      tr: "Başını kaldır, ne gördüğünü bil. Gök konumları cihazda hesaplanır; on bir dilde, ücretsiz ve hesapsız.",
    },
    platform: "iOS",
    status: "live",
    year: 2026,
    url: "https://nox.behelit.dev",
    appStore: "https://apps.apple.com/us/app/nox-star-map-night-sky/id6804192340",
    colors: { ground: "#05070C", ink: "#F4F5F8", accent: "#E7DFC6" },
  },
  {
    id: "anchor",
    name: "Anchor",
    kind: { en: "From overwhelm to action", tr: "Kaostan eyleme" },
    summary: {
      en: "Put every open thought on a spatial canvas and leave with the one thing to do next. Local-first, in eleven languages.",
      tr: "Aklındaki her şeyi mekânsal bir tuvale dök, yapılacak tek bir sonraki adımla çık. Cihazda çalışır, on bir dilde.",
    },
    platform: "iOS",
    status: "live",
    year: 2026,
    url: "https://anchor.behelit.dev",
    appStore: "https://apps.apple.com/us/app/anchor-overwhelm-to-action/id6812118531",
    colors: { ground: "#08080A", ink: "#F4F2ED", accent: "#8DE8EB" },
  },
  {
    id: "bonfire",
    name: "Bonfire",
    kind: { en: "Social network for players", tr: "Oyuncular için sosyal ağ" },
    summary: {
      en: "Feeds, reviews and lists for people who play games, with profiles, themes and badges. A complete client and backend.",
      tr: "Oyun oynayanlar için akış, inceleme ve listeler; profiller, temalar ve rozetlerle. Eksiksiz bir istemci ve backend.",
    },
    platform: "iOS · Android",
    status: "in-development",
    year: 2026,
    url: "https://bonfire.behelit.dev",
    colors: { ground: "#0A0A0C", ink: "#F2EEEC", accent: "#FF5500" },
  },
  {
    id: "tether",
    name: "Tether",
    kind: { en: "Relational intelligence", tr: "İlişkisel zekâ" },
    summary: {
      en: "An AI companion for the people in your life: a map of your relationships and SAGE, a guide for staying close.",
      tr: "Hayatındaki insanlar için bir yapay zekâ yardımcısı: ilişkilerinin haritası ve yakın kalman için bir rehber olan SAGE.",
    },
    platform: "iOS · Android",
    status: "in-development",
    year: 2026,
    url: "https://tether.behelit.dev",
    colors: { ground: "#000000", ink: "#F8FAFC", accent: "#06B6D4" },
  },
  {
    id: "awaittoken",
    name: "AwaitToken",
    kind: { en: "Night reader for engineers", tr: "Mühendisler için gece okuyucusu" },
    summary: {
      en: "Long-form lessons on agentic development and scientific thinking, with questions set between the passages. Built for the studio's own study.",
      tr: "Ajan tabanlı geliştirme ve bilimsel düşünme üzerine uzun dersler; pasajların arasında sorular. Stüdyonun kendi çalışması için yapıldı.",
    },
    platform: "iOS",
    status: "in-development",
    year: 2026,
    url: "https://awaittoken.behelit.dev",
    colors: { ground: "#15161A", ink: "#ECE7DD", accent: "#ECE7DD" },
  },
];

export function product(id: Product["id"]): Product {
  const found = products.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown product: ${id}`);
  return found;
}
