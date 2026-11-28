import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductLanding } from "@/components/product/ProductLanding";
import { SoulenEntry } from "@/components/product/SoulenEntry";
import { copy, legal } from "@/content/sites/soulen";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/soulen/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("soulen", lang, copy);
}

export default async function SoulenPage({ params }: PageProps<"/soulen/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ProductLanding id="soulen" lang={lang} copy={siteCopy(copy, lang)} legal={legal} visual={<SoulenEntry lang={lang} />} />;
}
