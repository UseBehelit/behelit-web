import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { studioCopy } from "@/content/studio";
import { isLocale, locales } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const egg = "M16 3.5c5.2 0 9 6.1 9 13.4 0 6.6-4 11.6-9 11.6s-9-5-9-11.6C7 9.6 10.8 3.5 16 3.5Z";

export async function GET(_: Request, { params }: RouteContext<"/behelit/assets/og/[lang]">) {
  const { lang } = await params;
  const copy = studioCopy[isLocale(lang) ? lang : "en"];
  const font = await readFile(path.join(process.cwd(), "assets/behelit/fonts/InstrumentSerif-Regular.ttf"));
  const italic = await readFile(path.join(process.cwd(), "assets/behelit/fonts/InstrumentSerif-Italic.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0d0d0c",
          color: "#ecebe6",
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="44" height="44" viewBox="0 0 32 32">
            <path d={egg} fill="none" stroke="#ecebe6" strokeWidth="1.8" />
            <circle cx="16" cy="17" r="2.6" fill="#c2412d" />
          </svg>
          <span style={{ fontSize: 30, letterSpacing: 9, textTransform: "uppercase" }}>Behelit</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, lineHeight: 0.9, letterSpacing: -3 }}>
          <span>{copy.hero.title[0]}</span>
          <span style={{ fontStyle: "italic", color: "#9a978f" }}>{copy.hero.title[1]}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#9a978f", borderTop: "1px solid rgba(236,235,230,0.18)", paddingTop: 24 }}>
          <span>{copy.hero.eyebrow}</span>
          <span>behelit.dev</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Serif", data: font, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
