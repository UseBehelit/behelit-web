import { Inter, JetBrains_Mono } from "next/font/google";
import { localeParams } from "@/lib/sites";
import { productLayoutMetadata, productViewport } from "@/lib/product-site";
import "@/components/product/product.css";
import "./theme.css";

const body = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-mono", display: "swap" });

export const metadata = productLayoutMetadata("tether");
export const viewport = productViewport("tether");

export const dynamicParams = false;
export function generateStaticParams() {
  return localeParams("tether");
}

export default async function Layout({ children, params }: LayoutProps<"/tether/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={`tether ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
