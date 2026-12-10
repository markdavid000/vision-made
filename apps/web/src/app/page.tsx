import { CategoryIndex } from "@/features/catalog";
import { getCategorySummaries } from "@/features/catalog/server";
import { Hero } from "@/features/landing";

export default async function HomePage() {
  const categories = await getCategorySummaries();
  return (
    <main id="main" className="flex-1">
      <Hero />
      <CategoryIndex categories={categories} />
    </main>
  );
}
