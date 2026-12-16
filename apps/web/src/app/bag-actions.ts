"use server";

import { routes } from "@/config/routes";
import { priceLines } from "@/features/cart/server";
import { categoryOfProduct, getAllProducts } from "@/features/catalog/server";
import { type BagLine, bagLines, type PricedBag } from "@/lib/bag";

export async function priceBag(lines: readonly BagLine[]): Promise<PricedBag> {
  const products = await getAllProducts();
  return priceLines(
    bagLines(lines),
    products.map((product) => ({
      slug: product.slug,
      name: product.name,
      href: routes.product(categoryOfProduct(product), product.slug),
      photo: product.images[0].src,
      price: product.price,
      sizes: product.sizes,
    }))
  );
}
