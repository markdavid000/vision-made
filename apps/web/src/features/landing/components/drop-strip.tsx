import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { sharedCopy } from "@/components/shared/copy";
import { type CategorySlug, routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

interface Panel {
  slug: CategorySlug;
  photo: string;
  focus: string;
  ink: string;
  shaded?: boolean;
}

const ON_DARK = "text-foreground";
const ON_LIGHT = "text-background";

const PANELS: readonly Panel[] = [
  {
    slug: "casual",
    photo: "/editorial/casual-shirt-studio.jpg",
    focus: "object-[50%_24%]",
    ink: ON_DARK,
  },
  {
    slug: "suits",
    photo: "/editorial/suit-blue-studio.jpg",
    focus: "object-[50%_22%]",
    ink: ON_LIGHT,
  },
  {
    slug: "tracksuits",
    photo: "/editorial/tracksuit-grey-studio.jpg",
    focus: "object-[50%_16%]",
    ink: ON_DARK,
  },
  {
    slug: "sportswear",
    photo: "/products/teal-cycling-set.jpg",
    focus: "object-[50%_3%]",
    ink: ON_LIGHT,
  },
  {
    slug: "caps",
    photo: "/products/trucker-cap-front.jpg",
    focus: "object-[50%_24%]",
    ink: ON_LIGHT,
  },
  {
    slug: "beanies",
    photo: "/products/orange-beanie.jpg",
    focus: "object-[50%_60%]",
    ink: ON_DARK,
    shaded: true,
  },
];

const DOORWAY = 1;

export function DropStrip() {
  const { drop } = landingCopy;
  return (
    <section
      aria-labelledby="drop-heading"
      {...motionProps.scene("drop")}
      className="section-ink relative isolate h-(--stage) overflow-clip bg-background text-foreground [--panel:calc(var(--stage)-4.5rem)] [--stage:max(34rem,calc(100svh-var(--header-height)))] md:[--panel:calc(var(--stage)-4.25rem)]"
    >
      <div className="h-full overflow-x-auto" {...motionProps.part("frame")}>
        <div
          className="flex h-full w-max items-start gap-3 px-3 pt-3 md:gap-4 md:px-4 md:pt-4"
          {...motionProps.part("strip")}
        >
          <ul className="flex gap-3 md:gap-4">
            {PANELS.map((panel) => (
              <li key={panel.slug} className="h-(--panel) w-[84vw] md:w-[90vw]">
                <Link href={routes.category(panel.slug)} className="group relative block h-full">
                  <span className="relative block h-full overflow-hidden bg-tone">
                    <Image
                      src={panel.photo}
                      alt={drop.alts[panel.slug]}
                      fill
                      loading="eager"
                      sizes="(min-width: 48rem) 90vw, 110vw"
                      className={`object-cover transition-transform duration-1000 group-hover:scale-[1.02] ${panel.focus}`}
                    />
                    {panel.shaded ? (
                      <span className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-background/80 to-transparent" />
                    ) : null}
                    <span
                      className={`absolute bottom-3 left-3 text-[12vw] leading-[0.8] font-extrabold tracking-tighter uppercase md:bottom-6 md:left-6 md:text-[10vw] ${panel.ink}`}
                      {...motionProps.part("copy")}
                    >
                      {sharedCopy.categories[panel.slug]}
                    </span>
                  </span>
                  <span className="absolute inset-x-0 top-full block pt-3 text-sm leading-snug md:text-base">
                    {drop.lines[panel.slug]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex h-(--panel) items-center gap-6 pl-3 md:gap-12 md:pl-10">
            <h2
              id="drop-heading"
              className="rotate-180 text-center font-serif text-[calc(var(--panel)*0.185)] leading-[1.05] tracking-[0.03em] uppercase [writing-mode:vertical-rl]"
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
              className="group flex h-full w-[calc(var(--panel)*0.2)] shrink-0 rotate-180 items-center justify-center gap-[0.5em] bg-accent text-[calc(var(--panel)*0.085)] leading-none font-semibold tracking-tight text-paper transition-colors [writing-mode:vertical-rl] hover:bg-accent-hot"
            >
              {drop.link}
              <ArrowIcon className="rotate-90 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-0 z-20 flex items-center justify-center overflow-hidden bg-paper text-background mix-blend-lighten"
        {...motionProps.part("gate")}
      >
        <span
          className="relative grid grid-cols-2 text-[64vw] leading-[0.8] font-extrabold tracking-tighter whitespace-nowrap uppercase md:block md:text-[36vw] md:leading-none"
          {...motionProps.part("word")}
        >
          {Array.from(drop.gate).map((letter, index) => (
            <span
              key={letter}
              className="inline-block"
              {...(index === DOORWAY ? motionProps.part("doorway") : {})}
            >
              {letter}
            </span>
          ))}
        </span>
      </div>
    </section>
  );
}
