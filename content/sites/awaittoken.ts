import type { LocalizedSiteCopy } from "./types";

export const legal = [] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "AwaitToken — A night reader for engineers",
      description:
        "Long-form lessons on agentic development and scientific thinking, with questions set between the passages. Private beta.",
    },
    hero: {
      eyebrow: "Night reader for engineers",
      title: "Study after dark, one passage at a time.",
      lede: "AwaitToken is a reader for long-form lessons on agentic development and scientific thinking. Questions sit between the passages, and it remembers exactly where you stopped.",
    },
    facts: ["iOS and the web", "Dark by default", "English & Turkish", "Private beta"],
    features: {
      eyebrow: "The reader",
      title: "Made for reading on a phone at night.",
      items: [
        {
          title: "Long-form lessons",
          body: "A curriculum written to be read, not skimmed: agentic development and the habits of scientific thinking.",
        },
        {
          title: "Questions between passages",
          body: "Short questions break each lesson into steps, so understanding is checked while the passage is still fresh.",
        },
        {
          title: "Picks up where you stopped",
          body: "Progress is kept on the device, down to the passage, so a lesson can stretch across many nights.",
        },
      ],
    },
    standing: {
      eyebrow: "Availability",
      title: "Built for the studio's own study.",
      body: [
        "AwaitToken is the studio's private study tool, distributed through TestFlight. There are no plans for a public release.",
      ],
    },
    closing: "Await the token. Read the next line.",
  },
  tr: {
    meta: {
      title: "AwaitToken — Mühendisler için gece okuyucusu",
      description:
        "Ajan tabanlı geliştirme ve bilimsel düşünme üzerine uzun dersler; pasajların arasında sorular. Kapalı beta.",
    },
    hero: {
      eyebrow: "Mühendisler için gece okuyucusu",
      title: "Karanlıkta çalış, her seferinde bir pasaj.",
      lede: "AwaitToken, ajan tabanlı geliştirme ve bilimsel düşünme üzerine uzun dersler için bir okuyucu. Sorular pasajların arasında durur ve tam olarak nerede kaldığını hatırlar.",
    },
    facts: ["iOS ve web", "Varsayılan olarak karanlık", "İngilizce ve Türkçe", "Kapalı beta"],
    features: {
      eyebrow: "Okuyucu",
      title: "Gece telefonda okumak için yapıldı.",
      items: [
        {
          title: "Uzun dersler",
          body: "Göz gezdirmek için değil, okumak için yazılmış bir müfredat: ajan tabanlı geliştirme ve bilimsel düşünme alışkanlıkları.",
        },
        {
          title: "Pasajlar arasında sorular",
          body: "Kısa sorular her dersi adımlara böler; anlayış, pasaj henüz tazeyken sınanır.",
        },
        {
          title: "Kaldığın yerden devam",
          body: "İlerleme pasaj düzeyinde cihazda saklanır; bir ders birçok geceye yayılabilir.",
        },
      ],
    },
    standing: {
      eyebrow: "Erişim",
      title: "Stüdyonun kendi çalışması için yapıldı.",
      body: ["AwaitToken, stüdyonun TestFlight üzerinden dağıtılan özel çalışma aracı. Herkese açık yayın planı yok."],
    },
    closing: "Token'ı bekle. Sonraki satırı oku.",
  },
};
