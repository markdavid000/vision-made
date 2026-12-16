import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { LogoMark } from "@/components/shared/logo-mark";
import { RollText } from "@/components/shared/roll-text";
import { brand } from "@/config/brand";
import { routes } from "@/config/routes";
import { BagButton, BagSheet } from "@/features/cart";
import { type SearchEntry, SearchSheet } from "@/features/catalog";
import type { PriceBag } from "@/lib/bag";
import { whatsappChatLink } from "@/lib/contact-links";
import { SiteMenu } from "./site-menu";

interface SiteHeaderProps {
  pieces: readonly SearchEntry[];
  priceBag: PriceBag;
}

export function SiteHeader({ pieces, priceBag }: SiteHeaderProps) {
  return (
    <header className="site-header sticky top-0 z-40 bg-background">
      <div className="relative flex h-(--header-height) items-center px-4 md:gap-8 md:px-8">
        <SiteMenu />
        <Link
          href={routes.home}
          aria-label={sharedCopy.home}
          className="absolute left-1/2 -translate-x-1/2 p-1.5 transition-colors hover:text-accent"
        >
          <LogoMark className="h-10.5 w-auto md:h-13" />
        </Link>
        <div className="ml-auto md:ml-0">
          <SearchSheet entries={pieces} />
        </div>
        <a
          href={whatsappChatLink(brand.whatsappNumber, sharedCopy.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="group ml-auto hidden font-medium tracking-tight md:block"
        >
          <RollText>{sharedCopy.contact}</RollText>
        </a>
        <BagButton className="-mr-2.5 grid size-11 place-items-center" />
      </div>
      <BagSheet priceBag={priceBag} />
    </header>
  );
}
