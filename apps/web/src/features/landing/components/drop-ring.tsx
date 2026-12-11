import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { sharedCopy } from "@/components/shared/copy";
import { RollText } from "@/components/shared/roll-text";
import { type CategorySlug, routes } from "@/config/routes";
import { motionProps, ringRadius } from "@/lib/motion";
import { landingCopy } from "../copy";

type AltKey = keyof typeof landingCopy.drop.alts;

const PANELS: ReadonlyArray<{ slug: CategorySlug; photo: string; alt: AltKey }> = [
  { slug: "tracksuits", photo: "/editorial/tracksuit-pink-studio.jpg", alt: "pink" },
  { slug: "suits", photo: "/editorial/suit-tan-studio.jpg", alt: "tan" },
  { slug: "casual", photo: "/editorial/casual-white-studio.jpg", alt: "sofa" },
  { slug: "sportswear", photo: "/editorial/sportswear-run-sunrise.jpg", alt: "runner" },
  { slug: "caps", photo: "/products/trucker-cap.jpg", alt: "trucker" },
  { slug: "suits", photo: "/editorial/suit-blue-studio.jpg", alt: "sky" },
  { slug: "casual", photo: "/editorial/casual-shirt-studio.jpg", alt: "shirt" },
  { slug: "tracksuits", photo: "/editorial/tracksuit-grey-studio.jpg", alt: "grey" },
  { slug: "beanies", photo: "/products/orange-beanie.jpg", alt: "beanie" },
  { slug: "casual", photo: "/editorial/casual-denim-studio.jpg", alt: "denim" },
];

const RING_FACTOR = ringRadius(1000, PANELS.length) / 1000;

export function DropRing() {
  const { drop } = landingCopy;
  return (
    <section
      aria-labelledby="drop-heading"
      {...motionProps.scene("ring")}
      className="section-ink relative isolate h-[calc(100svh-var(--header-height))] min-h-[38rem] overflow-hidden bg-background text-foreground"
    >
      <div className="relative z-10 flex items-start justify-between gap-6 px-4 pt-6 md:px-6">
        <p className="bracketed font-mono text-[0.68rem] tracking-widest uppercase">{drop.label}</p>
        <p className="max-w-[15rem] text-right text-sm leading-snug text-muted">{drop.body}</p>
      </div>

      <div
        className="ring-stage absolute inset-0 flex items-center justify-center"
        style={{ "--ring-factor": RING_FACTOR } as CSSProperties}
      >
        <ul className="ring-wheel relative" {...motionProps.part("wheel")}>
          {PANELS.map((panel, index) => (
            <li
              key={panel.photo}
              className="ring-panel absolute inset-0"
              style={{ "--angle": `${(index * 360) / PANELS.length}deg` } as CSSProperties}
            >
              <Link href={routes.category(panel.slug)} className="group block h-full">
                <span className="relative block h-full overflow-hidden bg-tone">
                  <Image
                    src={panel.photo}
                    alt={drop.alts[panel.alt]}
                    fill
                    loading="eager"
                    sizes="(min-width: 48rem) 13rem, 8rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 flex justify-between font-mono text-[0.65rem] tracking-widest uppercase">
                  <span className="text-muted">{landingCopy.number(index + 1)}</span>
                  <span>{sharedCopy.categories[panel.slug]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-6 px-4 pb-6 md:flex-row md:items-end md:justify-between md:px-6">
        <h2
          id="drop-heading"
          className="text-[15vw] leading-[0.84] font-extrabold tracking-tighter uppercase md:text-[7.5vw]"
        >
          <span className="sr-only">{drop.heading}</span>
          <span aria-hidden="true" className="block">
            {drop.headingTop}
          </span>
          <span aria-hidden="true" className="block">
            {drop.headingBottom}
          </span>
        </h2>
        <Link
          href={routes.shop}
          className="group pointer-events-auto mr-16 inline-flex items-center gap-2 self-start bg-accent px-4 py-3 font-mono text-[0.68rem] tracking-widest text-foreground uppercase hover:bg-accent-hot md:mr-18 md:self-end"
        >
          <RollText>{drop.link}</RollText>
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
