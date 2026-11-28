import type { LocalizedSiteCopy } from "./types";

export const legal = ["privacy"] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Anchor — From overwhelm to action",
      description:
        "Capture what is on your mind, decide what matters now, and turn one thought into a small first step. Local, no account, in eleven languages.",
    },
    hero: {
      eyebrow: "Overwhelm to action",
      title: "Give your thoughts some space.",
      lede: "Anchor helps you capture what is on your mind, decide what matters now, and turn one thought into a step small enough to begin.",
    },
    facts: ["Free", "No account", "Stays on your device", "Eleven languages"],
    features: {
      eyebrow: "How it works",
      title: "Many thoughts in. One step out.",
      items: [
        {
          title: "Capture",
          body: "Write down everything on your mind onto a movable, spatial canvas. Nothing needs to be sorted yet.",
          shot: "capture",
          shotAlt: "Anchor's capture canvas with two thoughts: Laundry and Homework.",
        },
        {
          title: "Prioritize",
          body: "Place each thought by importance and effort, then choose the one to focus on. The rest stay saved for later.",
          shot: "place",
          shotAlt: "A thought placed on the importance and effort grid.",
        },
        {
          title: "Take one step",
          body: "Define a first action small enough to begin in about two minutes. Finish it, make it smaller, or come back later. There is no countdown.",
          shot: "step",
          shotAlt: "Anchor's step screen: Put clothes, with options to finish or make the step smaller.",
        },
        {
          title: "See your progress",
          body: "Every completed step becomes a star in your Star Vault, a constellation of what you have done.",
          shot: "grounded",
          shotAlt: "A completed step shown as a glowing star: A little more grounded.",
        },
      ],
    },
    closing: "Start with one thought. Choose one step.",
  },
  tr: {
    meta: {
      title: "Anchor — Kaostan eyleme",
      description:
        "Aklındakileri yaz, şu an neyin önemli olduğuna karar ver ve bir düşünceyi küçük bir ilk adıma dönüştür. Cihazda, hesapsız, on bir dilde.",
    },
    hero: {
      eyebrow: "Kaostan eyleme",
      title: "Düşüncelerine biraz yer aç.",
      lede: "Anchor aklındakileri yazmana, şu an neyin önemli olduğuna karar vermene ve bir düşünceyi başlayabileceğin kadar küçük bir adıma dönüştürmene yardım eder.",
    },
    facts: ["Ücretsiz", "Hesap yok", "Cihazında kalır", "On bir dil"],
    features: {
      eyebrow: "Nasıl çalışır",
      title: "Çok düşünce girer. Tek adım çıkar.",
      items: [
        {
          title: "Yaz",
          body: "Aklındaki her şeyi taşınabilir, mekânsal bir tuvale yaz. Henüz hiçbir şeyi sıralaman gerekmiyor.",
          shot: "capture",
          shotAlt: "İki düşünceli Anchor tuvali: Çamaşır ve Ödev.",
        },
        {
          title: "Önceliklendir",
          body: "Her düşünceyi önem ve çabaya göre yerleştir, odaklanacağını seç. Diğerleri sonrası için saklı kalır.",
          shot: "place",
          shotAlt: "Önem ve çaba ızgarasına yerleştirilmiş bir düşünce.",
        },
        {
          title: "Tek adım at",
          body: "Yaklaşık iki dakikada başlayabileceğin kadar küçük bir ilk eylem belirle. Bitir, küçült ya da sonra dön. Geri sayım yok.",
          shot: "step",
          shotAlt: "Anchor adım ekranı: bitirme ya da adımı küçültme seçenekleriyle.",
        },
        {
          title: "İlerlemeni gör",
          body: "Tamamlanan her adım Yıldız Kasası'nda bir yıldıza dönüşür; yaptıklarının takımyıldızı.",
          shot: "grounded",
          shotAlt: "Parlayan bir yıldız olarak gösterilen tamamlanmış adım.",
        },
      ],
    },
    closing: "Bir düşünceyle başla. Bir adım seç.",
  },
};
