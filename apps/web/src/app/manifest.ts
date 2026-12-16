import type { MetadataRoute } from "next";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

const OFF_WHITE = "#f7f3ee";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: routes.home,
    display: "standalone",
    background_color: OFF_WHITE,
    theme_color: OFF_WHITE,
    icons: [
      { src: "/icons/store-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/store-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
