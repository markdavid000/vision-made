import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import type { LandingPiece } from "../types";

interface EditStackProps {
  pieces: readonly LandingPiece[];
}

export function EditStack({ pieces }: EditStackProps) {
  const { edit } = landingCopy;
  return (
    <section
      aria-labelledby="edit-heading"
      {...motionProps.scene("fan")}
      className="group/fan relative isolate min-h-[34rem] overflow-hidden bg-background px-4 pt-6 pb-10 data-fanned:h-[calc(100svh-var(--header-height))] md:px-6"
    >
      <div className="relative z-10 grid grid-cols-12 items-start gap-x-4 gap-y-3">
        <p className="bracketed col-span-12 font-mono text-[0.68rem] tracking-widest uppercase md:col-span-3">
          <ScrambleText>{edit.label}</ScrambleText>
        </p>
        <h2
          id="edit-heading"
          className="col-span-12 text-3xl leading-none font-light tracking-tight uppercase md:col-span-6 md:text-5xl"
        >
          {edit.heading}
        </h2>
        <div className="col-span-12 md:col-span-3 md:text-right">
          <Link
            href={routes.shop}
            className="group inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-widest text-accent uppercase hover:text-accent-hot"
          >
            <RollText>{edit.link}</RollText>
            <ArrowIcon />
          </Link>
        </div>
      </div>

      <ul
        className="fan-stage mt-10 flex snap-x gap-3 overflow-x-auto pb-4 group-data-fanned/fan:absolute group-data-fanned/fan:inset-0 group-data-fanned/fan:m-0 group-data-fanned/fan:block group-data-fanned/fan:overflow-visible group-data-fanned/fan:p-0"
        {...motionProps.part("stage")}
      >
        {pieces.map((piece) => (
          <li
            key={piece.href}
            className="w-36 shrink-0 snap-start group-data-fanned/fan:absolute group-data-fanned/fan:top-[58%] group-data-fanned/fan:left-1/2 group-data-fanned/fan:-mt-24 group-data-fanned/fan:-ml-14 group-data-fanned/fan:w-28 md:w-48 md:group-data-fanned/fan:-mt-36 md:group-data-fanned/fan:-ml-24 md:group-data-fanned/fan:w-48"
            {...motionProps.part("card")}
          >
            <Link href={piece.href} className="group block">
              <span className="relative block aspect-3/4 overflow-hidden border-r-2 border-b border-foreground/60 bg-tone">
                <Image
                  src={piece.image.src}
                  alt={piece.image.alt}
                  fill
                  sizes="12rem"
                  className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span
                className="mt-2 flex justify-between gap-2 font-mono text-[0.6rem] tracking-wider uppercase"
                {...motionProps.part("copy")}
              >
                <span className="truncate">{piece.name}</span>
                <span className="shrink-0">{piece.price}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
