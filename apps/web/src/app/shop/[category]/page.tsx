import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sharedCopy } from "@/components/shared/copy";
import { categorySlugs } from "@/config/routes";
import { isCategorySlug, ShopListing } from "@/features/catalog";
import { getCategoryProducts } from "@/features/catalog/server";
import { pageCopy } from "../../copy";

export const dynamicParams = false;

export function generateStaticParams() {
  return categorySlugs.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  if (!isCategorySlug(category)) return {};
  const name = sharedCopy.categories[category];
  return { title: name, description: pageCopy.categoryDescription(name) };
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound();
  const products = await getCategoryProducts(category);
  return (
    <main id="main" className="relative z-10 flex-1 bg-background">
      <ShopListing title={sharedCopy.categories[category]} products={products} active={category} />
    </main>
  );
}
