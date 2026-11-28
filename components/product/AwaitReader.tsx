import type { Locale } from "@/lib/sites";

/* A study of AwaitToken's reader: a passage, then a question set between passages. */
const t = {
  en: {
    lesson: "Lesson 4 · Feedback loops",
    progress: "Passage 3 of 9",
    passage: "An agent that cannot observe the result of its own action is guessing. Give it a way to check, and the same model starts to correct itself.",
    question: "Question",
    ask: "What is the smallest check that would tell the agent it was wrong?",
    note: "Design study",
  },
  tr: {
    lesson: "Ders 4 · Geri bildirim döngüleri",
    progress: "Pasaj 3 / 9",
    passage: "Kendi eyleminin sonucunu gözlemleyemeyen bir ajan tahmin yürütür. Ona kontrol etmenin bir yolunu ver; aynı model kendini düzeltmeye başlar.",
    question: "Soru",
    ask: "Ajana yanıldığını söyleyecek en küçük kontrol nedir?",
    note: "Tasarım çalışması",
  },
} satisfies Record<Locale, unknown>;

export function AwaitReader({ lang }: { lang: Locale }) {
  const c = t[lang];
  return (
    <div className="at-page" role="img" aria-label={c.note}>
      <p className="at-meta">
        <span>{c.lesson}</span>
        <span>{c.progress}</span>
      </p>
      <p className="at-passage">{c.passage}</p>
      <div className="at-question">
        <p className="at-q-label">{c.question}</p>
        <p className="at-q">{c.ask}</p>
        <span className="at-caret" aria-hidden="true" />
      </div>
      <div className="at-progress" aria-hidden="true">
        <span style={{ width: "33%" }} />
      </div>
      <p className="at-note">{c.note}</p>
    </div>
  );
}
