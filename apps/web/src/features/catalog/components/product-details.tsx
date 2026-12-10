import Image from "next/image";
import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { brand } from "@/config/brand";
import { routes } from "@/config/routes";
import { whatsappChatLink } from "@/lib/contact-links";
import { catalogCopy } from "../copy";
import { categoryOf } from "../lib/catalog";
import type { Product } from "../types";
import { Price } from "./price";

interface ProductDetailsProps {
  product: Product;
}

const MICRO = "font-mono text-xs tracking-widest text-muted uppercase";

export function ProductDetails({ product }: ProductDetailsProps) {
  const category = categoryOf(product);
  const kind = catalogCopy.kinds[product.kind];
  return (
    <article className="grid grid-cols-12 gap-x-4 px-4 pt-6 pb-28 md:px-8">
      <div className="col-span-12 space-y-4 md:col-span-7">
        {product.images.map((image, index) => (
          <div key={image.src} className="relative aspect-3/4 overflow-hidden bg-tone">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 48rem) 58vw, 100vw"
              className="object-cover mix-blend-multiply"
            />
          </div>
        ))}
      </div>
      <div className="col-span-12 mt-8 self-start md:sticky md:top-[calc(var(--header-height)+2rem)] md:col-span-5 md:mt-0 md:pl-8">
        <nav aria-label={catalogCopy.breadcrumbLabel}>
          <ol className={`flex gap-2 ${MICRO}`}>
            <li>
              <Link href={routes.shop} className="hover:text-accent">
                {catalogCopy.shopTitle}
              </Link>
            </li>
            <li aria-hidden="true">{catalogCopy.crumbSeparator}</li>
            <li>
              <Link href={routes.category(category)} className="hover:text-accent">
                {sharedCopy.categories[category]}
              </Link>
            </li>
          </ol>
        </nav>
        <p className={`mt-8 ${MICRO}`}>{catalogCopy.micro(product.code, kind)}</p>
        <h1 className="mt-2 text-4xl leading-none font-semibold tracking-tight md:text-6xl">
          {product.name}
        </h1>
        <Price price={product.price} className="mt-4 text-2xl md:text-3xl" />
        <p className="mt-1 text-sm text-muted">{catalogCopy.fixedPrice}</p>

        <fieldset className="mt-8 border-t pt-6">
          <legend className={MICRO}>{catalogCopy.size}</legend>
          <div className="mt-6 flex flex-wrap gap-2">
            {product.sizes.map(({ size, inStock }) => (
              <label
                key={size}
                className="grid min-w-12 cursor-pointer place-items-center border px-3 py-3 font-mono text-sm transition-colors hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent has-disabled:cursor-not-allowed has-disabled:text-muted has-disabled:line-through has-disabled:hover:border-border"
              >
                <input
                  type="radio"
                  name="size"
                  value={size}
                  disabled={!inStock}
                  aria-label={inStock ? size : catalogCopy.sizeSoldOut(size)}
                  className="sr-only"
                />
                {size}
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          disabled
          aria-describedby="bag-soon"
          className="mt-8 w-full cursor-not-allowed border py-4 font-mono text-xs tracking-widest text-muted uppercase"
        >
          {catalogCopy.addToBag}
        </button>
        <p id="bag-soon" className="mt-3 text-sm text-muted">
          {catalogCopy.bagSoon}
        </p>
        <a
          href={whatsappChatLink(
            brand.whatsappNumber,
            catalogCopy.whatsappMessage(product.code, product.name)
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block w-full bg-accent py-4 text-center font-mono text-xs tracking-widest text-background uppercase transition-colors hover:bg-accent-hot focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {catalogCopy.orderOnWhatsApp}
        </a>

        <section className="mt-10 border-t pt-6">
          <h2 className={MICRO}>{catalogCopy.details}</h2>
          <p className="mt-4 text-base leading-relaxed">{product.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-muted">{catalogCopy.code}</dt>
            <dd>{product.code}</dd>
            <dt className="text-muted">{catalogCopy.collection}</dt>
            <dd>{sharedCopy.categories[category]}</dd>
          </dl>
        </section>
      </div>
    </article>
  );
}
