import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { localeParams } from "@/lib/sites";
import { productLayoutMetadata, productViewport } from "@/lib/product-site";
import "@/components/product/product.css";
import "./theme.css";

const display = Newsreader({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-mono", display: "swap" });

export const metadata = productLayoutMetadata("awaittoken");
export const viewport = productViewport("awaittoken");

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("awaittoken");
}

export default async function Layout({ children, params }: LayoutProps<"/awaittoken/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`awaittoken ${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
