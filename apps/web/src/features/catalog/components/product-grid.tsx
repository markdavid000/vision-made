import { catalogCopy } from "../copy";
import type { Product } from "../types";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: readonly Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <p className="py-24 text-2xl text-muted md:text-4xl">{catalogCopy.emptyCategory}</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} priority={index < 4} />
        </li>
      ))}
    </ul>
  );
}
