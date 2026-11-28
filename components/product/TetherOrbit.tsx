import type { Locale } from "@/lib/sites";

/* A study of Tether's dashboard orbit and a SAGE reply, in its OLED tokens. */
const t = {
  en: { you: "You", sage: "SAGE", reply: "It has been three weeks since you spoke with Marcus. A short message about his new job would land well.", note: "Design study" },
  tr: { you: "Sen", sage: "SAGE", reply: "Marcus'la konuşmayalı üç hafta oldu. Yeni işiyle ilgili kısa bir mesaj iyi gelir.", note: "Tasarım çalışması" },
} satisfies Record<Locale, unknown>;

const people = [
  { name: "Elena", r: 92, a: -30, close: true },
  { name: "Sarah", r: 92, a: 140, close: true },
  { name: "Marcus", r: 168, a: 40, close: false },
  { name: "Ada", r: 168, a: 205, close: true },
  { name: "Leo", r: 168, a: 290, close: false },
] as const;

export function TetherOrbit({ lang }: { lang: Locale }) {
  const c = t[lang];
  return (
    <div className="tt-wrap" role="img" aria-label={c.note}>
      <svg className="tt-orbit" viewBox="-220 -220 440 440" aria-hidden="true" focusable="false">
        <circle r="92" fill="none" stroke="rgba(255,255,255,0.09)" />
        <circle r="168" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 6" />
        <circle r="26" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" />
        <text y="5" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontFamily="var(--f-body)" fontWeight="600">{c.you}</text>
        {people.map((p) => {
          const x = Math.cos((p.a * Math.PI) / 180) * p.r;
          const y = Math.sin((p.a * Math.PI) / 180) * p.r;
          const color = p.close ? "#06B6D4" : "#E9C349";
          return (
            <g key={p.name}>
              <line x1="0" y1="0" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke={color} strokeOpacity="0.18" />
              <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="7" fill="#000" stroke={color} strokeWidth="1.5" />
              <text x={x.toFixed(1)} y={(y + 24).toFixed(1)} textAnchor="middle" fill="#94A3B8" fontSize="12" fontFamily="var(--f-body)">{p.name}</text>
            </g>
          );
        })}
      </svg>
      <div className="tt-bubble">
        <p className="tt-sage">{c.sage}</p>
        <p>{c.reply}</p>
      </div>
      <p className="tt-note">{c.note}</p>
    </div>
  );
}
