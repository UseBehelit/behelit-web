import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { MarkDefs } from "@/components/behelit/Mark";
import { studioCopy } from "@/content/studio";
import { isLocale, localeParams, siteUrl } from "@/lib/sites";
import "./globals.css";

/*
 * Display: Instrument Serif — sharp, high-contrast and quiet; it carries the
 * elegance so everything else can stay strict. Text: Geist. Labels and
 * figures: Geist Mono. Both Geist families cover Turkish.
 */
const display = localFont({
  src: [
    { path: "../../../assets/behelit/fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../../assets/behelit/fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});
const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap", preload: false });

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("behelit");
}

export async function generateMetadata({ params }: LayoutProps<"/behelit/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = studioCopy[lang].meta;
  const preview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
  return {
    metadataBase: new URL(siteUrl("behelit")),
    title: { default: copy.title, template: "%s — Behelit" },
    description: copy.description,
    applicationName: "Behelit",
    icons: {
      icon: [{ url: "/behelit/assets/icon-32.png", sizes: "32x32", type: "image/png" }],
      apple: [{ url: "/behelit/assets/icon-180.png", sizes: "180x180", type: "image/png" }],
    },
    robots: preview ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = { themeColor: "#0d0d0c", colorScheme: "dark" };

export default async function StudioLayout({ children, params }: LayoutProps<"/behelit/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <MarkDefs />
        {children}
      </body>
    </html>
  );
}
