import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";
import { categoryOf, isSoldOut } from "../lib/catalog";
import type { Product } from "../types";
import { PiecePhoto } from "./piece-photo";
import { Price } from "./price";

interface ProductCardProps {
  product: Product;
  wide?: boolean;
  priority?: boolean;
}

export function ProductCard({ product, wide = false, priority = false }: ProductCardProps) {
  const [cover] = product.images;
  const soldOut = isSoldOut(product);
  const sizes = `(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, ${wide ? "100vw" : "50vw"}`;
  return (
    <article>
      <Link href={routes.product(categoryOf(product), product.slug)} className="group block">
        <PiecePhoto slug={product.slug}>
          <div
            className={`relative overflow-hidden bg-tone ${wide ? "aspect-4/5 md:aspect-3/4" : "aspect-3/4"}`}
            {...motionProps.part("photo")}
          >
            <div className="absolute inset-0" {...motionProps.part("picture")}>
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
              />
            </div>
            {soldOut ? (
              <span className="absolute top-2 left-2 bg-background px-2 py-1 text-sm font-medium">
                {catalogCopy.soldOut}
              </span>
            ) : null}
          </div>
        </PiecePhoto>
        <h3
          className={`mt-3 leading-tight tracking-tight transition-colors group-hover:text-accent ${wide ? "text-xl font-medium md:text-base md:font-normal" : "text-base"}`}
        >
          {product.name}
        </h3>
        <Price price={product.price} className="mt-1 font-medium" />
      </Link>
    </article>
  );
}
