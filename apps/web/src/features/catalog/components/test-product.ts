import { naira } from "@/lib/money";
import type { Product } from "../types";

export function testProduct(overrides: Partial<Product> = {}): Product {
  return {
    slug: "black-tracksuit-top",
    code: "VM-001",
    name: "Black tracksuit top",
    kind: "tracksuit-top",
    price: naira(45_000),
    description: "Heavy brushed fleece.",
    sizes: [
      { size: "M", inStock: true },
      { size: "XL", inStock: false },
    ],
    images: [
      { src: "/placeholders/tracksuit-black-studio.jpg", alt: "Model in a black tracksuit" },
    ],
    ...overrides,
  };
}
