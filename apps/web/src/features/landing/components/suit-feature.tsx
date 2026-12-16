import Image from "next/image";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import { ActionLink } from "./action-link";

export function SuitFeature() {
  const { feature } = landingCopy;
  return (
    <section
      aria-labelledby="feature-heading"
      {...motionProps.scene("expand")}
      className="relative isolate h-[calc(100svh-var(--header-height))] min-h-[34rem] overflow-hidden bg-background"
    >
      <div className="absolute inset-0 overflow-hidden" {...motionProps.part("frame")}>
        <Image
          src="/editorial/suit-black-studio.jpg"
          alt={feature.alt}
          fill
          sizes="(min-width: 48rem) 112vw, 160vw"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-foreground/55" {...motionProps.part("shade")} />
      </div>

      <h2
        id="feature-heading"
        className="pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-between px-3 text-[16vw] leading-[0.8] font-extrabold tracking-tighter text-background uppercase mix-blend-difference md:px-6 md:text-[17vw]"
      >
        <span className="sr-only">{feature.title}</span>
        <span aria-hidden="true" {...motionProps.part("title-left")}>
          {feature.titleLeft}
        </span>
        <span aria-hidden="true" {...motionProps.part("title-right")}>
          {feature.titleRight}
        </span>
      </h2>

      <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-12 items-end gap-x-4 gap-y-4 px-4 pb-6 text-background md:px-6 md:pb-8">
        <p
          className="col-span-12 max-w-md text-lg leading-snug md:col-span-6 md:text-xl"
          {...motionProps.part("copy")}
        >
          {feature.body}
        </p>
        <div className="col-span-12 md:col-span-6 md:text-right" {...motionProps.part("copy")}>
          <ActionLink href={routes.category("suits")}>{feature.link}</ActionLink>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-background [clip-path:circle(0%_at_50%_100%)]"
        {...motionProps.part("circle")}
      />
    </section>
  );
}
