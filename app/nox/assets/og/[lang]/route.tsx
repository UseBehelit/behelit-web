import { copy } from "@/content/sites/nox";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("nox");

export async function GET(_: Request, { params }: RouteContext<"/nox/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("nox", lang, copy);
}
