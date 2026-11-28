import { sitemapResponse } from "@/lib/product-site";

export const dynamic = "force-static";
export const GET = () => sitemapResponse("soulen", ["/privacy", "/terms", "/account-deletion"]);
