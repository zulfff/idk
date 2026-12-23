import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  devIndicators: false,
  images: { unoptimized: true },
  ...(process.env.PORTFOLIO_STATIC === "1" ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
