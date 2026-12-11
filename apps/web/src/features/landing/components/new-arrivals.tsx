import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import type { LandingPiece } from "../types";

const SHAPES = [
  { cell: "md:col-span-3 md:mt-40", speed: 6 },
  { cell: "mt-16 md:col-span-3 md:mt-0", speed: -4 },
  { cell: "md:col-span-4 md:mt-20", speed: 8 },
  { cell: "mt-16 md:col-span-2 md:mt-64", speed: -6 },
  { cell: "md:col-span-2 md:col-start-2 md:mt-6", speed: 4 },
  { cell: "mt-16 md:col-span-4 md:mt-28", speed: -8 },
  { cell: "md:col-span-3 md:col-start-10 md:-mt-10", speed: 6 },
] as const;

interface NewArrivalsProps {
  pieces: readonly LandingPiece[];
}

export function NewArrivals({ pieces }: NewArrivalsProps) {
  const { arrivals } = landingCopy;
  return (
    <section
      aria-labelledby="arrivals-heading"
      className="px-4 pt-16 pb-28 md:px-6 md:pt-24 md:pb-40"
    >
      <div className="grid grid-cols-12 items-end gap-x-4 gap-y-3 border-b pb-4">
        <p className="bracketed col-span-12 font-mono text-[0.68rem] tracking-widest text-muted uppercase md:col-span-3">
          <ScrambleText>{arrivals.label}</ScrambleText>
        </p>
        <h2
          id="arrivals-heading"
          className="col-span-9 text-[11vw] leading-[0.85] font-light tracking-tight uppercase md:col-span-6 md:text-[5.5vw]"
          {...motionProps.reveal("lines")}
        >
          {arrivals.heading}
        </h2>
        <div className="col-span-3 text-right">
          <Link
            href={routes.shop}
            className="group inline-flex items-center gap-2 font-mono text-[0.68rem] tracking-widest text-accent uppercase hover:text-accent-hot"
          >
            <RollText>{arrivals.viewAll}</RollText>
            <ArrowIcon />
          </Link>
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 items-start gap-x-3 md:grid-cols-12 md:gap-x-0">
        {pieces.map((piece, index) => {
          const shape = SHAPES[index % SHAPES.length];
          return (
            <li
              key={piece.href}
              className={`${shape.cell} border p-2`}
              {...motionProps.float(shape.speed)}
            >
              <Link href={piece.href} className="group block">
                <span
                  className="relative block aspect-3/4 overflow-hidden bg-tone"
                  {...motionProps.reveal("mask")}
                >
                  <Image
                    src={piece.image.src}
                    alt={piece.image.alt}
                    fill
                    sizes="(min-width: 48rem) 30vw, 50vw"
                    className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="text-sm leading-tight font-medium">{piece.name}</span>
                  <span className="shrink-0 font-mono text-xs">{piece.price}</span>
                </span>
                <span className="mt-6 flex items-center justify-between bg-tone px-2 py-1.5 font-mono text-[0.62rem] tracking-widest text-accent uppercase group-hover:text-accent-hot">
                  <span>{arrivals.view}</span>
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
