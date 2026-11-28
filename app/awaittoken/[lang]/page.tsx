import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AwaitReader } from "@/components/product/AwaitReader";
import { ProductLanding } from "@/components/product/ProductLanding";
import { copy, legal } from "@/content/sites/awaittoken";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/awaittoken/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("awaittoken", lang, copy);
}

export default async function AwaitTokenPage({ params }: PageProps<"/awaittoken/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ProductLanding id="awaittoken" lang={lang} copy={siteCopy(copy, lang)} legal={legal} visual={<AwaitReader lang={lang} />} />;
}
