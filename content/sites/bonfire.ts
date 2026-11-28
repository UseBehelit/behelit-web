import type { LocalizedSiteCopy } from "./types";

export const legal = ["privacy", "terms"] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Bonfire — Social network for players",
      description:
        "Feeds, reviews and lists for people who play games. Built in full, then shelved before launch. A Behelit case study.",
    },
    hero: {
      eyebrow: "Social network for players",
      title: "Where players gather around the fire.",
      lede: "Bonfire is a feed, review and list app for people who play games. The client and its backend were built; the studio stopped it before launch.",
    },
    facts: ["iOS & Android", "Expo client", "Postgres backend", "Shelved before launch"],
    features: {
      eyebrow: "What was built",
      title: "A full product, ready to seed.",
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
    standing: {
      eyebrow: "Why it stopped",
      title: "Shelved on purpose.",
      body: [
        "A social network costs money from its first user and only earns once it is large. For a one-studio product, that meant paying for infrastructure long before any revenue could cover it.",
        "Every service module reads and writes the database, and the app shows correct empty states; what is missing is an audience and the budget to grow one. The studio chose to stop there rather than launch something it could not sustain.",
      ],
    },
    closing: "Some fires are banked, not put out.",
  },
  tr: {
    meta: {
      title: "Bonfire — Oyuncular için sosyal ağ",
      description:
        "Oyun oynayanlar için akış, inceleme ve listeler. Eksiksiz geliştirildi, yayından önce rafa kaldırıldı. Bir Behelit vaka çalışması.",
    },
    hero: {
      eyebrow: "Oyuncular için sosyal ağ",
      title: "Oyuncuların ateşin başında buluştuğu yer.",
      lede: "Bonfire oyun oynayanlar için bir akış, inceleme ve liste uygulaması. İstemci ve backend'i yazıldı; stüdyo onu yayından önce durdurdu.",
    },
    facts: ["iOS ve Android", "Expo istemci", "Postgres backend", "Yayından önce durduruldu"],
    features: {
      eyebrow: "Neler yapıldı",
      title: "Veriyle doldurulmaya hazır, eksiksiz bir ürün.",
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
    standing: {
      eyebrow: "Neden durdu",
      title: "Bilinçli olarak rafa kaldırıldı.",
      body: [
        "Bir sosyal ağ ilk kullanıcısından itibaren para harcatır ve ancak büyüdüğünde kazandırır. Tek stüdyolu bir ürün için bu, herhangi bir gelir karşılayamadan çok önce altyapıya ödeme yapmak demekti.",
        "Her servis modülü veritabanını okuyup yazıyor ve uygulama doğru boş durumları gösteriyor; eksik olan bir kitle ve onu büyütecek bütçe. Stüdyo, sürdüremeyeceği bir şeyi yayınlamak yerine orada durmayı seçti.",
      ],
    },
    closing: "Bazı ateşler söndürülmez, küllenir.",
  },
};
