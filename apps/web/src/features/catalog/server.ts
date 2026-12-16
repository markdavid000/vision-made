import type { CategorySlug } from "@/config/routes";
import { categoryOf, findProduct, productsIn } from "./lib/catalog";
import { placeholderProducts } from "./lib/placeholder-products";
import type { Product } from "./types";

export async function getAllProducts(): Promise<readonly Product[]> {
  return placeholderProducts;
}

export async function getCategoryProducts(category: CategorySlug): Promise<Product[]> {
  return productsIn(placeholderProducts, category);
}

export async function getProduct(
  category: CategorySlug,
  slug: string
): Promise<Product | undefined> {
  return findProduct(placeholderProducts, category, slug);
}

export { categoryOf as categoryOfProduct };
