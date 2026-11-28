import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnchorField } from "@/components/product/AnchorField";
import { Phone, ProductLanding } from "@/components/product/ProductLanding";
import { copy, legal } from "@/content/sites/anchor";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/anchor/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("anchor", lang, copy);
}

export default async function AnchorPage({ params }: PageProps<"/anchor/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ProductLanding
      id="anchor"
      lang={lang}
      copy={siteCopy(copy, lang)}
      legal={legal}
      visual={
        <>
          <AnchorField />
          <Phone src="/anchor/assets/shots/hold.webp" alt="" priority />
        </>
      }
    />
  );
}
