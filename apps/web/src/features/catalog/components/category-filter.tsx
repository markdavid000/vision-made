import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { categorySlugs, routes, type CategorySlug } from "@/config/routes";
import { catalogCopy } from "../copy";

interface CategoryFilterProps {
  active: CategorySlug | null;
}

const LINK =
  "border-b border-transparent pb-1 transition-colors hover:text-accent aria-[current=page]:border-accent aria-[current=page]:text-foreground";

export function CategoryFilter({ active }: CategoryFilterProps) {
  return (
    <nav aria-label={catalogCopy.filterLabel}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs tracking-widest text-muted uppercase">
        <li>
          <Link
            href={routes.shop}
            aria-current={active === null ? "page" : undefined}
            className={LINK}
          >
            {catalogCopy.everything}
          </Link>
        </li>
        {categorySlugs.map((slug) => (
          <li key={slug}>
            <Link
              href={routes.category(slug)}
              aria-current={active === slug ? "page" : undefined}
              className={LINK}
            >
              {sharedCopy.categories[slug]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
