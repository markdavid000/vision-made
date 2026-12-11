import { CategoryIndex } from "@/features/catalog";
import { getCategorySummaries } from "@/features/catalog/server";
import {
  CampaignMask,
  CollectionStories,
  Hero,
  IntroLoader,
  Lookbook,
  SplitScreen,
} from "@/features/landing";

export default async function HomePage() {
  const categories = await getCategorySummaries();
  return (
    <>
      <IntroLoader />
      <main id="main" className="relative z-10 flex-1 bg-background">
        <Hero />
        <CampaignMask />
        <CollectionStories />
        <Lookbook />
        <SplitScreen />
        <CategoryIndex categories={categories} />
      </main>
    </>
  );
}
