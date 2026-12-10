import type { MetadataRoute } from "next";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).map((path) => ({ url: `${siteConfig.url}${path}` }));
}
