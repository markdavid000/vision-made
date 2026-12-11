import type { CategorySlug } from "@/config/routes";

export interface LandingPiece {
  href: string;
  name: string;
  price: string;
  image: { src: string; alt: string };
}

export interface LandingCategory {
  slug: CategorySlug;
  count: number;
}
