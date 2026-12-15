"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sharedCopy } from "@/components/shared/copy";
import { RollText } from "@/components/shared/roll-text";
import { categorySlugs, routes } from "@/config/routes";
import { useGlidingBlock } from "@/hooks/use-gliding-block";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

export function CategoryNav() {
  const page = usePathname();
  const { block, listProps, itemProps } = useGlidingBlock();
  const { left, top, width, height } = block;
  return (
    <nav aria-label={sharedCopy.categoriesLabel} className="md:h-full">
      <ul
        className="relative isolate -mx-1 flex justify-between text-[0.8rem] font-medium md:mx-0 md:h-full md:text-base"
        {...listProps}
      >
        <li
          aria-hidden="true"
          className={`pointer-events-none absolute -z-10 overflow-hidden ${block.gliding ? `transition-[left,top,width] duration-500 ${EASE}` : ""}`}
          style={{ left, top, width, height }}
        >
          <span
            className={`block size-full bg-accent transition-transform duration-400 ${EASE} ${block.shown ? "" : "translate-y-full"}`}
          />
        </li>
        {categorySlugs.map((slug) => {
          const href = routes.category(slug);
          const current = page === href || page.startsWith(`${href}/`);
          return (
            <li key={slug} className="md:h-full" {...itemProps}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className="group flex items-center px-1 py-1 tracking-tight transition-colors duration-300 hover:text-paper focus-visible:text-paper focus-visible:outline-none aria-[current]:bg-accent aria-[current]:text-paper md:h-full md:px-5 md:py-0"
              >
                <RollText>{sharedCopy.categories[slug]}</RollText>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
