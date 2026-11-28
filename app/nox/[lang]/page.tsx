import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoxSky } from "@/components/product/NoxSky";
import { Phone, ProductLanding } from "@/components/product/ProductLanding";
import { copy, legal } from "@/content/sites/nox";
import { productPageMetadata, siteCopy } from "@/lib/product-site";
import { isLocale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/nox/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return productPageMetadata("nox", lang, copy);
}

export default async function NoxPage({ params }: PageProps<"/nox/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <ProductLanding
      id="nox"
      lang={lang}
      copy={siteCopy(copy, lang)}
      legal={legal}
      visual={
        <>
          <NoxSky />
          <Phone src="/nox/assets/shots/sky.webp" alt="" priority />
        </>
      }
    />
  );
}
