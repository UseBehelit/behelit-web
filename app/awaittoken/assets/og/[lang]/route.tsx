import { copy } from "@/content/sites/awaittoken";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("awaittoken");

export async function GET(_: Request, { params }: RouteContext<"/awaittoken/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("awaittoken", lang, copy);
}
