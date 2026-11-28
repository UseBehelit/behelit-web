import { copy } from "@/content/sites/anchor";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("anchor");

export async function GET(_: Request, { params }: RouteContext<"/anchor/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("anchor", lang, copy);
}
