import type { MetadataRoute } from "next";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { categoryOfProduct, getAllProducts } from "@/features/catalog/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();
  const paths = [
    routes.home,
    routes.shop,
    ...categorySlugs.map((slug) => routes.category(slug)),
    ...products.map((product) => routes.product(categoryOfProduct(product), product.slug)),
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
