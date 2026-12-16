import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import type { LandingPiece } from "../types";
import { ActionLink } from "./action-link";

interface NewArrivalsProps {
  pieces: readonly LandingPiece[];
}

export function NewArrivals({ pieces }: NewArrivalsProps) {
  const { arrivals } = landingCopy;
  return (
    <section
      aria-labelledby="arrivals-heading"
      {...motionProps.scene("showcase")}
      className="group/showcase relative isolate flex h-(--stage) flex-col overflow-clip bg-background [--stage:max(36rem,calc(100svh-var(--header-height)))] md:grid md:grid-cols-12"
    >
      <div className="relative order-2 min-h-0 flex-1 md:order-none md:col-span-5 md:col-start-8 md:row-start-1 md:h-(--stage)">
        {pieces.map((piece) => (
          <Link
            key={piece.href}
            href={piece.href}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 hidden overflow-hidden bg-tone group-data-live/showcase:block first:block"
            {...motionProps.part("photo")}
          >
            <span className="absolute inset-0 block" {...motionProps.part("picture")}>
              <Image
                src={piece.image.src}
                alt=""
                fill
                sizes="(min-width: 48rem) 45vw, 100vw"
                className="object-cover object-[50%_18%]"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="contents md:col-span-7 md:col-start-1 md:row-start-1 md:flex md:h-(--stage) md:flex-col md:justify-between md:px-8 md:py-10">
        <h2
          id="arrivals-heading"
          className="order-1 overflow-hidden px-4 pt-4 pb-3 font-serif text-[12vw] leading-none tracking-tight md:order-none md:p-0 md:pb-2 md:text-[min(6.4vw,calc(var(--stage)*0.13))]"
        >
          <span className="block" {...motionProps.part("row")}>
            {arrivals.heading}
          </span>
        </h2>
        <ul className="order-3 px-4 pt-3 md:order-none md:p-0">
          {pieces.map((piece) => (
            <li key={piece.href} className="overflow-hidden">
              <span className="block" {...motionProps.part("row")}>
                <Link
                  href={piece.href}
                  className="flex min-h-[min(2.75rem,calc(var(--stage)*0.056))] items-center text-[6.6vw] leading-[1.12] font-medium tracking-tighter transition-colors hover:text-accent focus-visible:text-accent md:block md:min-h-0 md:py-[0.1em] md:text-[min(3.9vw,calc(var(--stage)*0.066))]"
                  {...motionProps.part("name")}
                >
                  {piece.name}
                </Link>
              </span>
            </li>
          ))}
        </ul>
        <div className="order-4 overflow-hidden px-4 pt-3 pb-4 md:order-none md:p-0">
          <span className="block" {...motionProps.part("row")}>
            <ActionLink href={routes.shop}>{arrivals.viewAll}</ActionLink>
          </span>
        </div>
      </div>
    </section>
  );
}
