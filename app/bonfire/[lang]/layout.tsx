import { Hanken_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { localeParams } from "@/lib/sites";
import { productLayoutMetadata, productViewport } from "@/lib/product-site";
import "@/components/product/product.css";
import "./theme.css";

const display = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-mono", display: "swap" });

export const metadata = productLayoutMetadata("bonfire");
export const viewport = productViewport("bonfire");

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("bonfire");
}

export default async function Layout({ children, params }: LayoutProps<"/bonfire/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`bonfire ${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
