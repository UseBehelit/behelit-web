import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BonfireFeed } from "@/components/product/BonfireFeed";
import { ProductLanding } from "@/components/product/ProductLanding";
import { copy, legal } from "@/content/sites/bonfire";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/bonfire/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("bonfire", lang, copy);
}

export default async function BonfirePage({ params }: PageProps<"/bonfire/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ProductLanding id="bonfire" lang={lang} copy={siteCopy(copy, lang)} legal={legal} visual={<BonfireFeed lang={lang} />} />;
}
