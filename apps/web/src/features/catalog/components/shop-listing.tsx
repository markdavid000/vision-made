import type { CategorySlug } from "@/config/routes";
import { catalogCopy } from "../copy";
import type { Product } from "../types";
import { CategoryFilter } from "./category-filter";
import { ProductGrid } from "./product-grid";

interface ShopListingProps {
  title: string;
  products: readonly Product[];
  active: CategorySlug | null;
}

export function ShopListing({ title, products, active }: ShopListingProps) {
  return (
    <div className="px-4 pt-10 pb-28 md:px-8">
      <div className="grid grid-cols-12 items-end gap-x-4 border-b pb-6">
        <h1 className="col-span-12 text-[16vw] leading-[0.8] font-semibold tracking-tighter uppercase md:col-span-9 md:text-[11vw]">
          {title}
        </h1>
        <p className="col-span-12 mt-4 font-mono text-xs tracking-widest text-muted uppercase md:col-span-3 md:mt-0 md:text-right">
          {catalogCopy.pieces(products.length)}
        </p>
      </div>
      <div className="py-6">
        <CategoryFilter active={active} />
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
