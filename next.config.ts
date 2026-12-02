import type { NextConfig } from "next";
import path from "node:path";

const isBuild = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Production builds are plain static files in out/: no server functions, so free hosting
  // limits never run out. GitHub stats are fetched at build time; a scheduled rebuild keeps them fresh.
  output: "export",
  // With a static export, the export lands in distDir. Keep dev and production builds apart.
  distDir: process.env.PORTFOLIO_BUILD_DIR || (isBuild ? "out" : ".next"),
  images: { unoptimized: true },
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
