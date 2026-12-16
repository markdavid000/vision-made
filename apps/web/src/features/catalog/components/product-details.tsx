import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { sharedCopy } from "@/components/shared/copy";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";
import { categoryOf } from "../lib/catalog";
import type { Product } from "../types";
import { Price } from "./price";
import { ProductCard } from "./product-card";
import { ProductGallery } from "./product-gallery";

interface ProductDetailsProps {
  product: Product;
  more: readonly Product[];
  children: ReactNode;
}

export function ProductDetails({ product, more, children }: ProductDetailsProps) {
  const category = categoryOf(product);
  const name = sharedCopy.categories[category];
  return (
    <>
      <article className="grid-cols-12 gap-x-4 pb-12 md:grid md:px-8 md:pt-6 md:pb-20">
        <div className="relative md:col-span-7">
          <ProductGallery slug={product.slug} images={product.images} />
          <Link
            href={routes.category(category)}
            className="absolute top-3 left-4 flex h-11 items-center gap-2 bg-background px-3 font-medium tracking-tight transition-colors hover:text-accent md:left-3"
          >
            <ArrowIcon className="-rotate-135" />
            {name}
          </Link>
        </div>
        <div className="self-start px-4 pt-4 md:sticky md:top-[calc(var(--header-height)+2rem)] md:col-span-5 md:px-0 md:pt-0 md:pl-8">
          <h1 className="text-[min(2.25rem,9vw)] leading-none font-bold tracking-tighter md:text-5xl lg:text-7xl">
            {product.name}
          </h1>
          <Price
            price={product.price}
            className="mt-4 hidden text-3xl font-medium tracking-tight md:block"
          />
          <div className="mt-5 md:mt-8">{children}</div>
          <p className="mt-6 text-lg leading-snug tracking-tight md:mt-8 md:text-xl">
            {product.description}
          </p>
          <p className="mt-4 text-muted">{catalogCopy.itemCode(product.code)}</p>
          <p className="text-muted">{catalogCopy.fixedPrice}</p>
        </div>
      </article>
      {more.length > 0 ? (
        <section aria-labelledby="more-heading" className="pb-12 md:pb-20">
          <h2
            id="more-heading"
            className="px-4 pb-4 font-serif text-[12vw] leading-none tracking-tight md:px-8 md:pb-6 md:text-[5vw]"
          >
            {catalogCopy.more(name)}
          </h2>
          <ul
            {...motionProps.reveal("unfold")}
            className="flex snap-x scroll-px-4 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain px-4 md:scroll-px-8 md:gap-4 md:px-8"
          >
            {more.map((piece) => (
              <li key={piece.slug} className="w-[62vw] shrink-0 snap-start md:w-[24vw]">
                <ProductCard product={piece} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
