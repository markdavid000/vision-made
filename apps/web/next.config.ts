import type { NextConfig } from "next";
import { SCREEN_PHOTO_WIDTHS, SMALL_PHOTO_WIDTHS } from "./src/config/photos";
import { SECURITY_HEADERS } from "./src/config/security-headers";

const nextConfig: NextConfig = {
  reactCompiler: true,
  agentRules: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/photo-loader.ts",
    imageSizes: SMALL_PHOTO_WIDTHS,
    deviceSizes: SCREEN_PHOTO_WIDTHS,
  },
  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
