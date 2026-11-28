import type { Locale } from "@/lib/sites";

/* A typographic study of Bonfire's feed in its own tokens. Game titles are invented. */
const t = {
  en: { tabs: ["Verified", "For You", "Following"], chips: ["All", "Games", "Reviews", "Lists", "News"], review: "Review", list: "List", score: "Score", by: "by", saves: "saves", note: "Design study" },
  tr: { tabs: ["Onaylı", "Senin İçin", "Takip"], chips: ["Tümü", "Oyunlar", "İncelemeler", "Listeler", "Haberler"], review: "İnceleme", list: "Liste", score: "Puan", by: "yazan", saves: "kayıt", note: "Tasarım çalışması" },
} satisfies Record<Locale, unknown>;

export function BonfireFeed({ lang }: { lang: Locale }) {
  const c = t[lang];
  return (
    <div className="bf-device" role="img" aria-label={c.note}>
      <div className="bf-tabs">
        {c.tabs.map((tab, i) => (
          <span key={tab} data-active={i === 1 || undefined}>{tab}</span>
        ))}
      </div>
      <div className="bf-chips">
        {c.chips.map((chip, i) => (
          <span key={chip} data-active={i === 0 || undefined}>{chip}</span>
        ))}
      </div>
      <article className="bf-card">
        <div className="bf-art bf-art-a" />
        <div className="bf-card-body">
          <p className="bf-kind">{c.review}</p>
          <p className="bf-title">Hollow Meridian</p>
          <p className="bf-text">“The last third earns every hour before it.”</p>
          <div className="bf-strip">
            <span>{c.by} ashwalker</span>
            <span className="bf-score">{c.score} 9.1</span>
          </div>
        </div>
      </article>
      <article className="bf-card">
        <div className="bf-card-body">
          <p className="bf-kind">{c.list}</p>
          <p className="bf-title">Ten slow-burn RPGs</p>
          <ol className="bf-list">
            <li>Ashen Crown</li>
            <li>Tidewright</li>
            <li>Lanterns of Oss</li>
          </ol>
          <div className="bf-strip">
            <span>{c.by} kiln</span>
            <span>312 {c.saves}</span>
          </div>
        </div>
      </article>
      <p className="bf-note">{c.note}</p>
    </div>
  );
}
