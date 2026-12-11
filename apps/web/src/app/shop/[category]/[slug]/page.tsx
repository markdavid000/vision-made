import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isCategorySlug, ProductDetails } from "@/features/catalog";
import { categoryOfProduct, getAllProducts, getProduct } from "@/features/catalog/server";

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ category: categoryOfProduct(product), slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]/[slug]">): Promise<Metadata> {
  const { category, slug } = await params;
  const product = isCategorySlug(category) ? await getProduct(category, slug) : undefined;
  if (!product) return {};
  const [cover] = product.images;
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: cover.src, alt: cover.alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[category]/[slug]">) {
  const { category, slug } = await params;
  const product = isCategorySlug(category) ? await getProduct(category, slug) : undefined;
  if (!product) notFound();
  return (
    <main id="main" className="relative z-10 flex-1 bg-background">
      <ProductDetails product={product} />
    </main>
  );
}
