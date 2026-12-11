import { categorySlugs, type CategorySlug } from "@/config/routes";
import type { CategorySummary, Product, ProductKind } from "../types";

const CATEGORY_OF: Record<ProductKind, CategorySlug> = {
  "tracksuit-top": "tracksuits",
  "tracksuit-trousers": "tracksuits",
  suit: "suits",
  casual: "casual",
  sportswear: "sportswear",
  cap: "caps",
  beanie: "beanies",
};

export function categoryOf(product: Product): CategorySlug {
  return CATEGORY_OF[product.kind];
}

export function isCategorySlug(value: string): value is CategorySlug {
  return (categorySlugs as readonly string[]).includes(value);
}

export function productsIn(products: readonly Product[], category: CategorySlug): Product[] {
  return products.filter((product) => categoryOf(product) === category);
}

export function findProduct(
  products: readonly Product[],
  category: CategorySlug,
  slug: string
): Product | undefined {
  return products.find((product) => product.slug === slug && categoryOf(product) === category);
}

export function isSoldOut(product: Product): boolean {
  return product.sizes.every((size) => !size.inStock);
}

export function summariseCategories(products: readonly Product[]): CategorySummary[] {
  return categorySlugs.flatMap((slug) => {
    const inCategory = productsIn(products, slug);
    const first = inCategory[0];
    return first ? [{ slug, count: inCategory.length, cover: first.images[0] }] : [];
  });
}
