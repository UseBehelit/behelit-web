import type { LocalizedSiteCopy } from "./types";

export const legal = ["privacy"] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Nox — Star map and night sky",
      description:
        "An interactive star map, tonight's planets, the Moon, cloud forecasts and celestial events. Every feature free, no account, in eleven languages.",
    },
    hero: {
      eyebrow: "Star map & night sky",
      title: "Look up. Know what you're seeing.",
      lede: "Nox maps the sky above wherever you are: stars, planets, the Moon and what is coming next. Every feature is free, with no account and no subscription.",
    },
    facts: ["Every feature free", "No account", "Works offline", "Eleven languages"],
    features: {
      eyebrow: "Inside",
      title: "A quiet instrument for the night.",
      items: [
        {
          title: "Explore your sky",
          body: "Drag and zoom an interactive map. Search stars and planets, trace constellation lines, and read each object's direction, altitude and brightness.",
          shot: "sky",
          shotAlt: "The Nox sky map with Jupiter, Mars and Pollux above the horizon.",
        },
        {
          title: "See what's up tonight",
          body: "Tonight's highlight, where to face and when, with cloud cover and darkness hour by hour so you can choose the clearer window.",
          shot: "tonight",
          shotAlt: "Tonight in Nox: Vega, with viewing times and a cloud forecast.",
        },
        {
          title: "Follow the Moon and planets",
          body: "The Moon's phase, illumination and rise and set times, and every planet above the horizon right now.",
          shot: "moon",
          shotAlt: "The Moon at 29% illumination, with Mars, Jupiter and Saturn listed below.",
        },
        {
          title: "Plan around the sky",
          body: "Meteor showers, eclipses and conjunctions, with viewing guidance and visibility estimates for your location.",
          shot: "events",
          shotAlt: "Upcoming events: the Draconid, Orionid and Northern Taurid meteor showers.",
        },
      ],
    },
    closing: "Look up. There's more to see.",
  },
  tr: {
    meta: {
      title: "Nox — Yıldız haritası ve gece gökyüzü",
      description:
        "Etkileşimli yıldız haritası, bu gecenin gezegenleri, Ay, bulut tahmini ve gök olayları. Tüm özellikler ücretsiz, hesapsız, on bir dilde.",
    },
    hero: {
      eyebrow: "Yıldız haritası ve gece gökyüzü",
      title: "Başını kaldır. Ne gördüğünü bil.",
      lede: "Nox, nerede olursan ol üstündeki gökyüzünü haritalar: yıldızlar, gezegenler, Ay ve sırada ne olduğu. Tüm özellikler ücretsiz; hesap ya da abonelik yok.",
    },
    facts: ["Tüm özellikler ücretsiz", "Hesap yok", "Çevrimdışı çalışır", "On bir dil"],
    features: {
      eyebrow: "İçinde",
      title: "Gece için sessiz bir alet.",
      items: [
        {
          title: "Gökyüzünü keşfet",
          body: "Etkileşimli haritayı sürükle ve yakınlaştır. Yıldız ve gezegen ara, takımyıldız çizgilerini izle; her cismin yönünü, yüksekliğini ve parlaklığını oku.",
          shot: "sky",
          shotAlt: "Ufkun üstünde Jüpiter, Mars ve Pollux'u gösteren Nox gök haritası.",
        },
        {
          title: "Bu gece ne var, gör",
          body: "Gecenin öne çıkanı, nereye ve ne zaman bakılacağı; daha açık saati seçebilmen için saat saat bulut ve karanlık bilgisi.",
          shot: "tonight",
          shotAlt: "Nox'ta bu gece: gözlem saatleri ve bulut tahminiyle Vega.",
        },
        {
          title: "Ay'ı ve gezegenleri izle",
          body: "Ay'ın evresi, aydınlanma oranı, doğuş ve batış saatleri; şu anda ufkun üstündeki her gezegen.",
          shot: "moon",
          shotAlt: "Yüzde 29 aydınlanmış Ay; altında Mars, Jüpiter ve Satürn.",
        },
        {
          title: "Gökyüzüne göre plan yap",
          body: "Meteor yağmurları, tutulmalar ve kavuşumlar; konumuna göre gözlem rehberi ve görünürlük tahminleriyle.",
          shot: "events",
          shotAlt: "Yaklaşan olaylar: Drakonid, Orionid ve Kuzey Taurid meteor yağmurları.",
        },
      ],
    },
    closing: "Başını kaldır. Görülecek daha çok şey var.",
  },
};
