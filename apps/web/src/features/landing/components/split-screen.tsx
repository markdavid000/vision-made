import Image from "next/image";
import Link from "next/link";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const SIDES = [
  { slug: "casual", photo: "/editorial/casual-shirt-studio.jpg", copy: landingCopy.split.casual },
  {
    slug: "sportswear",
    photo: "/editorial/sportswear-run-sunrise.jpg",
    copy: landingCopy.split.sportswear,
  },
] as const;

export function SplitScreen() {
  return (
    <section aria-labelledby="split-heading" className="px-4 pt-20 md:px-8 md:pt-28">
      <h2
        id="split-heading"
        className="pb-4 font-mono text-xs tracking-widest text-muted uppercase"
      >
        <ScrambleText>{landingCopy.split.heading}</ScrambleText>
      </h2>
      <span aria-hidden="true" className="block h-px origin-left bg-border" {...motionProps.line} />
      <ul className="mt-6 grid gap-x-4 gap-y-12 md:grid-cols-2">
        {SIDES.map((side) => (
          <li key={side.slug}>
            <Link href={routes.category(side.slug)} className="group block">
              <span className="relative block aspect-4/5 overflow-hidden bg-tone">
                <span className="absolute inset-0" {...motionProps.blinds}>
                  <Image
                    src={side.photo}
                    alt={side.copy.alt}
                    fill
                    sizes="(min-width: 48rem) 50vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
                  />
                </span>
              </span>
              <span className="mt-4 flex items-end justify-between gap-4">
                <span className="text-[13vw] leading-[0.85] font-semibold tracking-tighter uppercase transition-colors group-hover:text-accent md:text-[6vw]">
                  {side.copy.title}
                </span>
                <span className="font-mono text-xs tracking-widest text-accent uppercase">
                  <RollText>{side.copy.link}</RollText>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
