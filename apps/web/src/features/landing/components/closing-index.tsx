import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { sharedCopy } from "@/components/shared/copy";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import type { LandingCategory } from "../types";

interface ClosingIndexProps {
  categories: readonly LandingCategory[];
}

export function ClosingIndex({ categories }: ClosingIndexProps) {
  const { closing } = landingCopy;
  return (
    <section
      aria-labelledby="closing-heading"
      {...motionProps.scene("veil")}
      className="section-ink relative isolate overflow-hidden bg-background px-4 pt-24 pb-28 text-foreground md:px-6 md:pt-36 md:pb-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-paper opacity-0"
        {...motionProps.part("veil")}
      />

      <div className="relative grid grid-cols-12 gap-x-4">
        <p className="col-span-6 font-mono text-[0.68rem] leading-relaxed tracking-widest uppercase md:col-span-2 md:col-start-2">
          <span className="block text-muted">{closing.season}</span>
          <ScrambleText>{closing.seasonValue}</ScrambleText>
        </p>
        <p className="col-span-6 text-right text-sm leading-snug text-muted md:col-span-3 md:col-start-10">
          {closing.promise}
        </p>
      </div>

      <h2
        id="closing-heading"
        className="mt-8 text-[22vw] leading-[0.82] font-extrabold tracking-tighter uppercase md:mt-4 md:text-[14vw]"
      >
        <span className="sr-only">{closing.heading}</span>
        <span aria-hidden="true" className="block" {...motionProps.reveal("lines")}>
          {closing.lineTop}
        </span>
        <span
          aria-hidden="true"
          className="block pl-[8vw] md:pl-[22vw]"
          {...motionProps.reveal("lines")}
        >
          {closing.lineBottom}
        </span>
      </h2>

      <div className="mt-6 flex justify-end font-mono text-[0.68rem] leading-relaxed tracking-widest uppercase md:mt-0">
        <p className="text-right">
          <span className="block text-muted">{closing.index}</span>
          {landingCopy.index(2, 2)}
        </p>
      </div>

      <ul className="mt-16 grid grid-cols-2 items-end gap-x-3 gap-y-10 md:mt-24 md:grid-cols-6 md:gap-x-4">
        {categories.map((category, index) => (
          <li
            key={category.slug}
            className="stair"
            style={{ "--step": index } as CSSProperties}
            {...motionProps.part("tile")}
          >
            <Link href={routes.category(category.slug)} className="group block">
              <span className="relative block aspect-[3/4.2] overflow-hidden bg-foreground text-background">
                <span className="absolute top-2 left-2 z-10 font-mono text-[0.65rem] font-medium tracking-widest uppercase">
                  {sharedCopy.categories[category.slug]}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-[-0.04em] bottom-[-0.2em] text-[52vw] leading-none font-extrabold tracking-tighter transition-transform duration-700 group-hover:-translate-y-[4%] md:text-[17vw]"
                >
                  {index + 1}
                </span>
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-2 font-mono text-[0.65rem] tracking-widest uppercase">
                <span className="text-muted">{landingCopy.pieces(category.count)}</span>
                <span className="inline-flex items-center gap-1 group-hover:underline">
                  {closing.shop}
                  <ArrowIcon />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
