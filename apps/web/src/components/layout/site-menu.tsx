"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { sharedCopy } from "@/components/shared/copy";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { useOverlay } from "@/hooks/use-overlay";

const ROWS = [
  { href: routes.shop, name: sharedCopy.everything },
  ...categorySlugs.map((slug) => ({
    href: routes.category(slug),
    name: sharedCopy.categories[slug],
  })),
];

const BUTTON =
  "-ml-2.5 flex h-11 min-w-11 cursor-pointer items-center justify-center gap-3 font-medium tracking-tight md:ml-0 md:justify-start";

function place(index: number) {
  return { "--row": index } as CSSProperties;
}

export function SiteMenu() {
  const page = usePathname();
  const { dialog, phase, chosen, open, close, choose, onCancel } = useOverlay(page);
  const chosenRow = ROWS.findIndex((row) => row.href === chosen);

  const isCurrent = (href: string) =>
    page === href || (href !== routes.shop && page.startsWith(`${href}/`));

  return (
    <>
      <button
        type="button"
        aria-label={sharedCopy.menu.open}
        aria-haspopup="dialog"
        aria-expanded={phase !== "closed"}
        onClick={open}
        className={BUTTON}
      >
        <span aria-hidden="true" className="menu-lines" />
        <span className="hidden md:inline">{sharedCopy.menu.name}</span>
      </button>
      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-label={sharedCopy.categoriesLabel}
        data-phase={phase}
        data-lenis-prevent=""
        onCancel={onCancel}
        className="site-menu"
      >
        <div className="menu-bar relative flex h-(--header-height) shrink-0 items-center bg-background px-4 text-foreground md:px-8">
          <button
            type="button"
            aria-label={sharedCopy.menu.close}
            onClick={close}
            className={BUTTON}
          >
            <span aria-hidden="true" className="menu-lines" />
            <span className="hidden md:inline">{sharedCopy.menu.shut}</span>
          </button>
          <Link
            href={routes.home}
            aria-label={sharedCopy.home}
            onNavigate={close}
            className="absolute left-1/2 -translate-x-1/2 py-3 text-xl leading-none font-bold tracking-tighter whitespace-nowrap uppercase md:text-3xl"
          >
            {siteConfig.name}
          </Link>
        </div>
        <ul className="menu-rows">
          {ROWS.map(({ href, name }, index) => (
            <li key={href} className="menu-row" style={place(index)}>
              <Link
                href={href}
                aria-current={isCurrent(href) ? "page" : undefined}
                transitionTypes={["sheet"]}
                onNavigate={() => choose(href)}
                className="flex h-full items-center bg-background px-4 text-foreground transition-colors hover:bg-accent hover:text-paper focus-visible:bg-accent focus-visible:text-paper focus-visible:outline-none active:bg-accent active:text-paper aria-[current]:bg-accent aria-[current]:text-paper md:px-8"
              >
                <span className="menu-name">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
        {chosenRow >= 0 ? (
          <div
            aria-hidden="true"
            className="menu-cover bg-accent text-paper"
            style={place(chosenRow)}
          >
            <span className="menu-cover-row px-4 md:px-8">
              <span className="menu-name">{ROWS[chosenRow].name}</span>
            </span>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
