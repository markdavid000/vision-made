import type { MetadataRoute } from "next";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [routes.home, ...categorySlugs.map((slug) => routes.category(slug))];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
