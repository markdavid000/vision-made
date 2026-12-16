import type { Kobo } from "@/lib/money";

export type ProductKind =
  "tracksuit-top" | "tracksuit-trousers" | "suit" | "casual" | "sportswear" | "cap" | "beanie";

export interface SizeStock {
  size: string;
  inStock: boolean;
}

interface ProductImage {
  src: string;
  alt: string;
}

export interface SearchEntry {
  href: string;
  name: string;
  price: string;
  photo: string;
  starter: boolean;
  named: string;
  described: string;
}

export interface Product {
  slug: string;
  code: string;
  name: string;
  kind: ProductKind;
  price: Kobo;
  description: string;
  sizes: readonly SizeStock[];
  images: readonly [ProductImage, ...ProductImage[]];
}
