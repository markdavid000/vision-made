import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { RollText } from "@/components/shared/roll-text";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="grid h-(--header-height) grid-cols-12 content-center gap-x-4 gap-y-2 px-4 md:px-8">
        <Link
          href={routes.home}
          aria-label={sharedCopy.home}
          className="col-span-12 text-sm font-semibold tracking-tight uppercase md:col-span-3"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label={sharedCopy.categoriesLabel} className="col-span-12 md:col-span-9">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs tracking-widest text-muted uppercase md:justify-end">
            {categorySlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={routes.category(slug)}
                  className="group transition-colors hover:text-accent focus-visible:text-accent"
                >
                  <RollText>{sharedCopy.categories[slug]}</RollText>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
