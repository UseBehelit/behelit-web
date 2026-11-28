import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { localeParams } from "@/lib/sites";
import { productLayoutMetadata, productViewport } from "@/lib/product-site";
import "@/components/product/product.css";
import "./theme.css";

const display = Playfair_Display({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-mono", display: "swap" });

export const metadata = productLayoutMetadata("soulen");
export const viewport = productViewport("soulen");

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("soulen");
}

export default async function Layout({ children, params }: LayoutProps<"/soulen/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`soulen ${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
