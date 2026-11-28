import { copy } from "@/content/sites/bonfire";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("bonfire");

export async function GET(_: Request, { params }: RouteContext<"/bonfire/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("bonfire", lang, copy);
}
