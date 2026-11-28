import type { LocalizedSiteCopy } from "./types";

export const legal = ["privacy", "terms"] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Bonfire — Social network for players",
      description:
        "Feeds, reviews and lists for people who play games. A Behelit concept.",
    },
    hero: {
      eyebrow: "Social network for players",
      title: "Where players gather around the fire.",
      lede: "Bonfire is a feed, review and list app for people who play games: follow the players whose taste you trust, and share what you play.",
    },
    facts: ["iOS & Android", "Expo client", "Postgres backend", "Profile themes"],
    features: {
      eyebrow: "Inside",
      title: "A complete product, end to end.",
      items: [
        {
          title: "Three feeds",
          body: "Verified, For You and Following, each filtering games, reviews, lists and news, with pull to refresh and endless scroll.",
        },
        {
          title: "Reviews and lists",
          body: "Write a review, rank a list, follow the people whose taste you trust. Every write that carries a rule runs as a database function.",
        },
        {
          title: "Profiles with character",
          body: "Profile themes such as Cinder Ash, Neon Void and Parchment, badges and perks, on one ember accent that only ever means yours or active.",
        },
      ],
    },
    closing: "Every player needs a fire to gather around.",
  },
  tr: {
    meta: {
      title: "Bonfire — Oyuncular için sosyal ağ",
      description:
        "Oyun oynayanlar için akış, inceleme ve listeler. Bir Behelit konsepti.",
    },
    hero: {
      eyebrow: "Oyuncular için sosyal ağ",
      title: "Oyuncuların ateşin başında buluştuğu yer.",
      lede: "Bonfire oyun oynayanlar için bir akış, inceleme ve liste uygulaması: zevkine güvendiğin oyuncuları takip et, oynadıklarını paylaş.",
    },
    facts: ["iOS ve Android", "Expo istemci", "Postgres backend", "Profil temaları"],
    features: {
      eyebrow: "İçinde",
      title: "Uçtan uca, eksiksiz bir ürün.",
      items: [
        {
          title: "Üç akış",
          body: "Onaylı, Senin İçin ve Takip; her biri oyun, inceleme, liste ve haberleri filtreler; yenilemek için çek ve sonsuz kaydırma.",
        },
        {
          title: "İncelemeler ve listeler",
          body: "İnceleme yaz, liste sırala, zevkine güvendiğin kişileri takip et. Kural taşıyan her yazma işlemi bir veritabanı fonksiyonu olarak çalışır.",
        },
        {
          title: "Karakterli profiller",
          body: "Cinder Ash, Neon Void ve Parchment gibi profil temaları, rozetler ve avantajlar; yalnızca 'senin' ya da 'aktif' anlamına gelen tek bir kor rengiyle.",
        },
      ],
    },
    closing: "Her oyuncunun etrafında toplanacağı bir ateşe ihtiyacı var.",
  },
};
