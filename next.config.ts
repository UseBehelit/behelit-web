import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 keeps the in-game screenshots crisp; everything else stays at the default.
  images: { qualities: [75, 90] },
};

export default nextConfig;
