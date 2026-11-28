import { copy } from "@/content/sites/soulen";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("soulen");

export async function GET(_: Request, { params }: RouteContext<"/soulen/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("soulen", lang, copy);
}
