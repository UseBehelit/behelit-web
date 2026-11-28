import { Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import { localeParams } from "@/lib/sites";
import { productLayoutMetadata, productViewport } from "@/lib/product-site";
import "@/components/product/product.css";
import "./theme.css";

const display = Fraunces({ subsets: ["latin", "latin-ext"], axes: ["opsz", "SOFT"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], preload: false, variable: "--font-mono", display: "swap" });

export const metadata = productLayoutMetadata("nox");
export const viewport = productViewport("nox");

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("nox");
}

export default async function Layout({ children, params }: LayoutProps<"/nox/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`nox ${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
