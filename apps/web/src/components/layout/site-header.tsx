import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { RollText } from "@/components/shared/roll-text";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { CategoryNav } from "./category-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="flex h-(--header-height) flex-col justify-center gap-2 px-4 md:flex-row md:items-center md:justify-between md:pr-3 md:pl-8">
        <Link
          href={routes.home}
          aria-label={sharedCopy.home}
          className="group self-start text-xl leading-none font-bold tracking-tighter uppercase md:self-center md:text-2xl"
        >
          <RollText>{siteConfig.name}</RollText>
        </Link>
        <CategoryNav />
      </div>
    </header>
  );
}
