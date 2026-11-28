import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./legal.css";

/*
 * The old studio legal URLs (www.behelit.dev/<app>/privacy, …) that App Store
 * listings link to. Each moves to its product's own host once that site is
 * ready; proxy.ts then redirects the old URL there. Until then they render
 * here, in a plain document style.
 */

const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.behelit.dev"),
  applicationName: "Behelit",
};

export const viewport: Viewport = { themeColor: "#0d0d0c", colorScheme: "dark" };

export default function LegalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
