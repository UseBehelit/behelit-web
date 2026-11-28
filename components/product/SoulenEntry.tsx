import Image from "next/image";
import type { Locale } from "@/lib/sites";

/*
 * A typographic study of a Soulen journal entry: the labels the app uses,
 * set over the Obsidian artwork. Marked as an illustration; it is not a
 * screenshot of a shipped screen.
 */
const text = {
  en: {
    note: "Illustration",
    date: "Tuesday, 3:12",
    original: "Original dream",
    dream: "A house I grew up in, but every door opened onto the sea. I was looking for a key I had never owned.",
    mine: "My reflection",
    reflection: "Something about moving out of the old flat.",
    ai: "AI suggestion · on request",
  },
  tr: {
    note: "İllüstrasyon",
    date: "Salı, 03:12",
    original: "Asıl rüya",
    dream: "Büyüdüğüm bir ev, ama her kapı denize açılıyordu. Hiç sahip olmadığım bir anahtarı arıyordum.",
    mine: "Benim yorumum",
    reflection: "Eski evden taşınmakla ilgili bir şey.",
    ai: "Yapay zekâ önerisi · isteğe bağlı",
  },
} satisfies Record<Locale, Record<string, string>>;

export function SoulenEntry({ lang }: { lang: Locale }) {
  const t = text[lang];
  return (
    <div className="soulen-entry">
      <Image className="soulen-art" src="/soulen/assets/obsidian.webp" alt="" width={1024} height={1024} priority />
      <figure className="soulen-card" aria-label={t.note}>
        <p className="soulen-meta">
          <span>{t.date}</span>
          <span>{t.note}</span>
        </p>
        <p className="soulen-label">{t.original}</p>
        <blockquote>{t.dream}</blockquote>
        <p className="soulen-label">{t.mine}</p>
        <p className="soulen-note">{t.reflection}</p>
        <p className="soulen-ai">
          <span aria-hidden="true">✦</span> {t.ai}
        </p>
      </figure>
    </div>
  );
}
