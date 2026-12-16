import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";
import type { Product } from "../types";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: readonly Product[];
}

const ROUND = 5;

function isWide(index: number, total: number): boolean {
  const place = index % ROUND;
  return place === ROUND - 1 || (index === total - 1 && place % 2 === 0);
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <p className="py-24 text-2xl text-muted md:text-4xl">{catalogCopy.emptyCategory}</p>;
  }
  const columns = products.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-3 lg:grid-cols-4";
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-9 md:gap-x-4 md:gap-y-14 ${columns}`}>
      {products.map((product, index) => {
        const wide = isWide(index, products.length);
        return (
          <li
            key={product.slug}
            data-drift={wide ? 0 : (index % ROUND) % 2 === 0 ? 0.5 : -0.5}
            className={wide ? "col-span-2 md:col-span-1" : ""}
            {...motionProps.part("row")}
          >
            <ProductCard product={product} wide={wide} priority={index < 2} />
          </li>
        );
      })}
    </ul>
  );
}
