import { sharedCopy } from "@/components/shared/copy";
import { categorySlugs, routes } from "@/config/routes";
import { formatPrice } from "@/lib/money";
import { catalogCopy } from "../copy";
import type { Product, SearchEntry } from "../types";
import { categoryOf, productsIn } from "./catalog";

function wordsOf(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function toSearchEntries(products: readonly Product[]): SearchEntry[] {
  const starters = new Set(categorySlugs.map((slug) => productsIn(products, slug)[0]?.slug));
  return products.map((product) => {
    const category = categoryOf(product);
    const [cover] = product.images;
    return {
      href: routes.product(category, product.slug),
      name: product.name,
      price: formatPrice(product.price),
      photo: cover.src,
      starter: starters.has(product.slug),
      named: `${product.name} ${catalogCopy.kinds[product.kind]} ${sharedCopy.categories[category]} ${product.code}`,
      described: product.description,
    };
  });
}

export function searchPieces(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  const wanted = wordsOf(query);
  if (wanted.length === 0) return entries.filter((entry) => entry.starter);
  const matches = (text: string) => {
    const words = wordsOf(text);
    return wanted.every((start) => words.some((word) => word.startsWith(start)));
  };
  const named = entries.filter((entry) => matches(entry.named));
  const described = entries.filter(
    (entry) => !named.includes(entry) && matches(`${entry.named} ${entry.described}`)
  );
  return [...named, ...described];
}
