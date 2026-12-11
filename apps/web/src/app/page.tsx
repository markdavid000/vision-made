import { categoryOfProduct, getAllProducts, getCategorySummaries } from "@/features/catalog/server";
import {
  ClosingIndex,
  DropRing,
  EditStack,
  Hero,
  IntroLoader,
  type LandingPiece,
  Manifesto,
  NewArrivals,
  SuitFeature,
} from "@/features/landing";
import { routes } from "@/config/routes";
import { formatPrice } from "@/lib/money";

const EDIT = [
  "white-cap",
  "yellow-pom-beanie",
  "white-cargo-trousers",
  "oxblood-tracksuit-trousers",
  "yellow-cap",
  "grey-tracksuit-trousers",
  "navy-fisherman-beanie",
  "trucker-cap",
  "orange-beanie",
];

const ARRIVALS = [
  "black-tailored-suit",
  "denim-jacket",
  "royal-blue-suit",
  "sand-tracksuit-top",
  "white-hoodie",
  "navy-pinstripe-suit",
  "black-sherpa-jacket",
];

export default async function HomePage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategorySummaries()]);
  const pieces = (slugs: readonly string[]): LandingPiece[] =>
    slugs.flatMap((slug) => {
      const product = products.find((candidate) => candidate.slug === slug);
      if (!product) return [];
      return [
        {
          href: routes.product(categoryOfProduct(product), product.slug),
          name: product.name,
          price: formatPrice(product.price),
          image: product.images[0],
        },
      ];
    });

  return (
    <>
      <IntroLoader />
      <main id="main" className="relative z-10 flex-1 bg-background">
        <Hero />
        <Manifesto />
        <SuitFeature />
        <EditStack pieces={pieces(EDIT)} />
        <DropRing />
        <NewArrivals pieces={pieces(ARRIVALS)} />
        <ClosingIndex categories={categories.map(({ slug, count }) => ({ slug, count }))} />
      </main>
    </>
  );
}
