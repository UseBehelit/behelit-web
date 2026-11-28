import type { LocalizedSiteCopy } from "./types";

export const legal = [] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Tether — Relational intelligence",
      description:
        "An AI companion for the people in your life, designed in full and shelved by choice. A Behelit case study.",
    },
    hero: {
      eyebrow: "Relational intelligence",
      title: "Keep the people who matter in orbit.",
      lede: "Tether was designed as a companion for your relationships: a map of the people in your life and SAGE, an AI guide that helps you stay close to them. It was built through sign-in and then shelved.",
    },
    facts: ["iOS & Android", "Email, Apple & Google sign-in", "Complete OLED design", "Shelved by choice"],
    features: {
      eyebrow: "The design",
      title: "Five screens, one quiet black.",
      items: [
        {
          title: "Dashboard",
          body: "Every relationship as a point in orbit, closer or drifting, so the ones that need attention are visible at a glance.",
        },
        {
          title: "SAGE",
          body: "A conversational guide for what to say, when to reach out and how to mend things, built as a full chat interface with loading and empty states.",
        },
        {
          title: "Log",
          body: "A record of moments with each person, feeding the map. Sign-in with email, Apple and Google works end to end.",
        },
      ],
    },
    standing: {
      eyebrow: "Why it stopped",
      title: "Shelved by choice.",
      body: [
        "Past sign-in, Tether's value would have come almost entirely from a third-party AI model. The studio decided not to build thin wrappers around someone else's model: they are easy to copy and hard to own.",
        "The design system, the five screens and their states remain as a complete study of what the product would have been.",
      ],
    },
    closing: "Close is a practice, not a feature.",
  },
  tr: {
    meta: {
      title: "Tether — İlişkisel zekâ",
      description:
        "Hayatındaki insanlar için bir yapay zekâ yardımcısı; tasarımı tamamlandı, bilinçli olarak rafa kaldırıldı. Bir Behelit vaka çalışması.",
    },
    hero: {
      eyebrow: "İlişkisel zekâ",
      title: "Önemli insanları yörüngende tut.",
      lede: "Tether ilişkilerin için bir yardımcı olarak tasarlandı: hayatındaki insanların haritası ve onlara yakın kalmana yardım eden yapay zekâ rehberi SAGE. Giriş akışına kadar geliştirildi, sonra rafa kaldırıldı.",
    },
    facts: ["iOS ve Android", "E-posta, Apple ve Google girişi", "Eksiksiz OLED tasarım", "Bilinçli olarak durduruldu"],
    features: {
      eyebrow: "Tasarım",
      title: "Beş ekran, tek bir sessiz siyah.",
      items: [
        {
          title: "Panel",
          body: "Her ilişki yörüngede bir nokta; yakın ya da uzaklaşan. İlgi isteyenler tek bakışta görünür.",
        },
        {
          title: "SAGE",
          body: "Ne söyleyeceğin, ne zaman ulaşacağın ve bir şeyi nasıl onaracağın için sohbet eden bir rehber; yükleme ve boş durumlarıyla eksiksiz bir sohbet arayüzü.",
        },
        {
          title: "Kayıt",
          body: "Her insanla yaşanan anların kaydı, haritayı besler. E-posta, Apple ve Google ile giriş uçtan uca çalışır.",
        },
      ],
    },
    standing: {
      eyebrow: "Neden durdu",
      title: "Bilinçli olarak rafa kaldırıldı.",
      body: [
        "Girişten sonra Tether'in değeri neredeyse tamamen üçüncü taraf bir yapay zekâ modelinden gelecekti. Stüdyo, başkasının modelinin etrafına ince sarmalayıcılar yapmamaya karar verdi: kopyalaması kolay, sahiplenmesi zor.",
        "Tasarım sistemi, beş ekran ve durumları, ürünün ne olacağının eksiksiz bir çalışması olarak duruyor.",
      ],
    },
    closing: "Yakınlık bir özellik değil, bir pratiktir.",
  },
};
