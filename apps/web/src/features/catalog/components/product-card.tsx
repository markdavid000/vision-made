import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { catalogCopy } from "../copy";
import { categoryOf, isSoldOut } from "../lib/catalog";
import type { Product } from "../types";
import { Price } from "./price";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [cover] = product.images;
  const soldOut = isSoldOut(product);
  return (
    <article>
      <Link href={routes.product(categoryOf(product), product.slug)} className="group block">
        <div className="relative aspect-3/4 overflow-hidden bg-tone">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
            className="object-cover mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
          />
          {soldOut ? (
            <span className="absolute top-2 left-2 bg-background px-2 py-1 font-mono text-[0.625rem] tracking-widest uppercase">
              {catalogCopy.soldOut}
            </span>
          ) : null}
        </div>
        <p className="mt-3 font-mono text-[0.625rem] tracking-widest text-muted uppercase">
          {catalogCopy.micro(product.code, catalogCopy.kinds[product.kind])}
        </p>
        <h3 className="mt-1 text-sm transition-colors group-hover:text-accent md:text-base">
          {product.name}
        </h3>
        <Price price={product.price} className="mt-1 text-sm font-medium md:text-base" />
      </Link>
    </article>
  );
}
