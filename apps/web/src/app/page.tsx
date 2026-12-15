import { categoryOfProduct, getAllProducts } from "@/features/catalog/server";
import {
  CrossedRibbons,
  DropStrip,
  Hero,
  IntroLoader,
  type LandingPiece,
  Lookbook,
  Manifesto,
  NewArrivals,
  SuitFeature,
} from "@/features/landing";
import { routes } from "@/config/routes";
import { formatPrice } from "@/lib/money";

const LOOKBOOK = [
  "blue-check-suit",
  "mint-tracksuit-trousers",
  "slate-tracksuit-top",
  "navy-fisherman-beanie",
  "seamless-set",
  "trucker-cap",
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
  const products = await getAllProducts();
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
        <Lookbook pieces={pieces(LOOKBOOK)} />
        <DropStrip />
        <CrossedRibbons />
        <NewArrivals pieces={pieces(ARRIVALS)} />
      </main>
    </>
  );
}
