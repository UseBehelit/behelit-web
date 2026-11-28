import type { LocalizedSiteCopy } from "./types";

export const legal = ["privacy", "terms", "account-deletion"] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Soulen — AI dream journal",
      description:
        "A dream journal that keeps your dreams in your own words, with an AI reading only when you ask for one. Not yet released.",
    },
    hero: {
      eyebrow: "AI dream journal",
      title: "Write the dream down before it fades.",
      lede: "Soulen keeps your dreams in your own words, lets you add what they mean to you and, only when you choose, offers an AI reading that points back to the lines it came from.",
    },
    facts: ["Your words first", "AI only with consent", "Obsidian & Ember design", "iOS"],
    features: {
      eyebrow: "The design",
      title: "Built around the dream itself.",
      items: [
        {
          title: "Your words first",
          body: "The original dream is the subject. Notes, readings and illustrations sit beside it, always labelled and never in its place.",
        },
        {
          title: "A reading you choose",
          body: "AI analysis runs when you ask for it and cites the passages it drew on. It suggests; you decide what a dream means.",
        },
        {
          title: "Threads over time",
          body: "Recurring places, people and feelings gather into threads, and a meaning can be revised as later dreams arrive.",
        },
      ],
    },
    standing: {
      eyebrow: "Where it stands",
      title: "Not on the App Store yet.",
      body: [
        "Soulen was submitted to the App Store and was not approved: review placed it too close to other apps in its category.",
        "Rather than resubmit the same thing, the studio is rebuilding it around the dream journal so that it clearly stands on its own. It will be released when that work is finished.",
      ],
    },
    closing: "Every night leaves something behind.",
  },
  tr: {
    meta: {
      title: "Soulen — Yapay zekâ destekli rüya günlüğü",
      description:
        "Rüyalarını kendi kelimelerinle saklayan, yalnızca istediğinde yapay zekâ yorumu sunan bir rüya günlüğü. Henüz yayınlanmadı.",
    },
    hero: {
      eyebrow: "Yapay zekâ destekli rüya günlüğü",
      title: "Rüyayı unutmadan yaz.",
      lede: "Soulen rüyalarını kendi kelimelerinle saklar, senin için ne anlama geldiklerini eklemene izin verir ve yalnızca sen istediğinde, dayandığı satırları gösteren bir yapay zekâ yorumu sunar.",
    },
    facts: ["Önce senin kelimelerin", "Yapay zekâ yalnızca izinle", "Obsidyen ve kor tasarımı", "iOS"],
    features: {
      eyebrow: "Tasarım",
      title: "Rüyanın kendisi etrafında kuruldu.",
      items: [
        {
          title: "Önce senin kelimelerin",
          body: "Asıl konu rüyanın kendisi. Notlar, yorumlar ve çizimler onun yanında durur; her zaman etiketli, asla onun yerine değil.",
        },
        {
          title: "Senin seçtiğin bir yorum",
          body: "Yapay zekâ analizi sen istediğinde çalışır ve dayandığı pasajları gösterir. Öneride bulunur; rüyanın anlamına sen karar verirsin.",
        },
        {
          title: "Zamanla oluşan izler",
          body: "Tekrar eden yerler, insanlar ve duygular izlerde toplanır; sonraki rüyalar geldikçe bir anlam yeniden düşünülebilir.",
        },
      ],
    },
    standing: {
      eyebrow: "Şu an nerede",
      title: "Henüz App Store'da değil.",
      body: [
        "Soulen App Store'a gönderildi ve onaylanmadı: inceleme, onu kendi kategorisindeki diğer uygulamalara fazla yakın buldu.",
        "Stüdyo aynı şeyi yeniden göndermek yerine, kendi başına net biçimde ayakta durması için onu rüya günlüğü etrafında yeniden inşa ediyor. Bu iş bittiğinde yayınlanacak.",
      ],
    },
    closing: "Her gece geride bir şey bırakır.",
  },
};
