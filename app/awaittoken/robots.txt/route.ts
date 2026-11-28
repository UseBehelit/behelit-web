import { robotsResponse } from "@/lib/product-site";

export const dynamic = "force-static";
export const GET = () => robotsResponse("awaittoken");
