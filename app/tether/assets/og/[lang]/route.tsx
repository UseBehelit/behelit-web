import { copy } from "@/content/sites/tether";
import { productOgImage } from "@/lib/product-site";
import { localeParams } from "@/lib/sites";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => localeParams("tether");

export async function GET(_: Request, { params }: RouteContext<"/tether/assets/og/[lang]">) {
  const { lang } = await params;
  return productOgImage("tether", lang, copy);
}
