import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TetherOrbit } from "@/components/product/TetherOrbit";
import { ProductLanding } from "@/components/product/ProductLanding";
import { copy, legal } from "@/content/sites/tether";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/tether/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("tether", lang, copy);
}

export default async function TetherPage({ params }: PageProps<"/tether/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ProductLanding id="tether" lang={lang} copy={siteCopy(copy, lang)} legal={legal} visual={<TetherOrbit lang={lang} />} />;
}
