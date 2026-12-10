import type { Metadata } from "next";
import { ShopListing } from "@/features/catalog";
import { getAllProducts } from "@/features/catalog/server";
import { pageCopy } from "../copy";

export const metadata: Metadata = {
  title: pageCopy.shopTitle,
  description: pageCopy.shopDescription,
};

export default async function ShopPage() {
  const products = await getAllProducts();
  return (
    <main id="main" className="flex-1">
      <ShopListing title={pageCopy.shopTitle} products={products} active={null} />
    </main>
  );
}
