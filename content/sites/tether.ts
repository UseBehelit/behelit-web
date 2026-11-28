import type { LocalizedSiteCopy } from "./types";

export const legal = [] as const;

export const copy: LocalizedSiteCopy = {
  en: {
    meta: {
      title: "Tether — Relational intelligence",
      description:
        "An AI companion for the people in your life. A Behelit concept.",
    },
    hero: {
      eyebrow: "Relational intelligence",
      title: "Keep the people who matter in orbit.",
      lede: "Tether is a companion for your relationships: a map of the people in your life, and SAGE, an AI guide that helps you stay close to them.",
    },
    facts: ["iOS & Android", "Email, Apple & Google sign-in", "Complete OLED design", "AI guide"],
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
    closing: "Close is a practice, not a feature.",
  },
  tr: {
    meta: {
      title: "Tether — İlişkisel zekâ",
      description:
        "Hayatındaki insanlar için bir yapay zekâ yardımcısı. Bir Behelit konsepti.",
    },
    hero: {
      eyebrow: "İlişkisel zekâ",
      title: "Önemli insanları yörüngende tut.",
      lede: "Tether ilişkilerin için bir yardımcı: hayatındaki insanların haritası ve onlara yakın kalmana yardım eden yapay zekâ rehberi SAGE.",
    },
    facts: ["iOS ve Android", "E-posta, Apple ve Google girişi", "Eksiksiz OLED tasarım", "Yapay zekâ rehberi"],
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
    closing: "Yakınlık bir özellik değil, bir pratiktir.",
  },
};
