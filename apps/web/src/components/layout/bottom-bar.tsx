"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sharedCopy } from "@/components/shared/copy";
import { brand } from "@/config/brand";
import { routes } from "@/config/routes";
import { BagButton } from "@/features/cart";
import { whatsappChatLink } from "@/lib/contact-links";

const STORE_PAGE = /^\/shop(\/[^/]+)?$/;
const ITEM =
  "flex h-16 w-full flex-col items-center justify-center gap-1 text-sm leading-none font-medium tracking-tight";
const ICON = "size-6";
const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1.75 } as const;

export function BottomBar() {
  const page = usePathname();
  if (!STORE_PAGE.test(page)) return null;
  const { bottomBar } = sharedCopy;
  return (
    <nav
      data-bottom-bar=""
      aria-label={bottomBar.label}
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background md:hidden"
    >
      <ul className="grid grid-cols-4">
        <li>
          <Link href={routes.home} className={ITEM}>
            <svg aria-hidden="true" viewBox="0 0 24 24" {...LINE} className={ICON}>
              <path d="m3.5 11 8.5-7.5 8.5 7.5M5.5 9.5v11h13v-11" />
            </svg>
            {bottomBar.home}
          </Link>
        </li>
        <li>
          <Link href={routes.shop} aria-current="true" className={`${ITEM} text-accent`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" {...LINE} className={ICON}>
              <path d="M4 4h6.5v7H4zM13.5 4H20v7h-6.5zM4 14h6.5v6.5H4zM13.5 14H20v6.5h-6.5z" />
            </svg>
            {bottomBar.shop}
          </Link>
        </li>
        <li>
          <BagButton showName className={ITEM} />
        </li>
        <li>
          <a
            href={whatsappChatLink(brand.whatsappNumber, sharedCopy.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className={ITEM}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" {...LINE} className={ICON}>
              <path d="M4 4.5h16v12h-9l-4.5 4v-4H4z" />
            </svg>
            {bottomBar.chat}
          </a>
        </li>
      </ul>
    </nav>
  );
}
