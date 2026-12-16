"use client";

import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { categorySlugs, routes, type CategorySlug } from "@/config/routes";
import { catalogCopy } from "../copy";
import { useCurrentInView } from "../hooks/use-current-in-view";

interface CategoryFilterProps {
  active: CategorySlug | null;
}

const LINKS = [
  { slug: null, href: routes.shop, name: sharedCopy.everything },
  ...categorySlugs.map((slug) => ({
    slug,
    href: routes.category(slug),
    name: sharedCopy.categories[slug],
  })),
];

export function CategoryFilter({ active }: CategoryFilterProps) {
  const row = useCurrentInView(active);
  return (
    <nav aria-label={catalogCopy.filterLabel} className="min-w-0 flex-1">
      <ul
        ref={row}
        className="relative flex scrollbar-none gap-1 overflow-x-auto overscroll-x-contain pr-4 md:justify-end md:pr-8"
      >
        {LINKS.map(({ slug, href, name }) => (
          <li key={href} className="shrink-0">
            <Link
              href={href}
              aria-current={active === slug ? "page" : undefined}
              className="flex h-11 items-center px-3 font-medium tracking-tight transition-colors hover:text-accent aria-[current=page]:bg-accent aria-[current=page]:text-paper md:px-2 lg:px-3"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
