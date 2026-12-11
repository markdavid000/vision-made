import Image from "next/image";
import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";
import type { CategorySummary } from "../types";

interface CategoryIndexProps {
  categories: readonly CategorySummary[];
}

export function CategoryIndex({ categories }: CategoryIndexProps) {
  return (
    <section aria-labelledby="collection-heading" className="px-4 pt-16 pb-28 md:px-8">
      <h2
        id="collection-heading"
        className="pb-4 font-mono text-xs tracking-widest text-muted uppercase"
      >
        <ScrambleText>{catalogCopy.collectionHeading}</ScrambleText>
      </h2>
      <span aria-hidden="true" className="block h-px origin-left bg-border" {...motionProps.line} />
      <ul aria-label={catalogCopy.indexLabel}>
        {categories.map((category, index) => (
          <li key={category.slug}>
            <Link
              href={routes.category(category.slug)}
              className="group grid grid-cols-12 items-center gap-x-4 py-4 md:py-6"
            >
              <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">
                {catalogCopy.indexNumber(index + 1)}
              </span>
              <span className="col-span-7 text-4xl leading-none font-semibold tracking-tighter uppercase transition-colors group-hover:text-accent md:col-span-8 md:text-[7vw]">
                {sharedCopy.categories[category.slug]}
              </span>
              <span className="col-span-3 flex items-center justify-end gap-4 md:col-span-3">
                <span className="hidden font-mono text-xs tracking-widest text-muted uppercase md:inline">
                  <ScrambleText>{catalogCopy.pieces(category.count)}</ScrambleText>
                </span>
                <span className="relative aspect-3/4 w-14 overflow-hidden bg-tone md:w-24">
                  <Image
                    src={category.cover.src}
                    alt=""
                    fill
                    sizes="6rem"
                    className="object-cover mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
                  />
                </span>
              </span>
            </Link>
            <span
              aria-hidden="true"
              className="block h-px origin-left bg-border"
              {...motionProps.line}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
