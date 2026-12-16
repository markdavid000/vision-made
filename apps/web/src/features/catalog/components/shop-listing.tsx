import type { CSSProperties } from "react";
import type { CategorySlug } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";
import type { Product } from "../types";
import { CategoryFilter } from "./category-filter";
import { ProductGrid } from "./product-grid";
import { ShopOpening } from "./shop-opening";

interface ShopListingProps {
  title: string;
  products: readonly Product[];
  active: CategorySlug | null;
}

export function ShopListing({ title, products, active }: ShopListingProps) {
  const letters = { "--letters": title.length } as CSSProperties;
  return (
    <div {...motionProps.scene("shelf")} className="shelf group/shelf pb-20" style={letters}>
      <ShopOpening active={active} />
      <div aria-hidden="true" className="shelf-room" {...motionProps.part("room")} />
      <div
        className="relative z-20 flex h-14 items-center gap-3 bg-background pl-4 group-data-live/shelf:sticky group-data-live/shelf:top-(--header-height) md:pl-8"
        {...motionProps.part("bar")}
      >
        <h1 className="shelf-name" {...motionProps.part("name")}>
          <span className="block">{title}</span>
        </h1>
        <p className="shelf-count" {...motionProps.part("count")}>
          {catalogCopy.pieces(products.length)}
        </p>
        <CategoryFilter active={active} />
      </div>
      <div className="px-4 pt-3 md:px-8 md:pt-6">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
