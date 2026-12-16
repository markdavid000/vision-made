import Image from "next/image";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import { ActionLink } from "./action-link";

const DOORWAY = 3;

export function Hero() {
  const { hero, wordmark } = landingCopy;
  const [first, second] = wordmark;
  return (
    <section className="px-2 pb-2 md:px-3 md:pb-3">
      <h1 className="sr-only">{hero.title}</h1>
      <div
        className="relative isolate h-[calc(max(34rem,100svh-var(--header-height))-0.75rem)] overflow-clip bg-tone"
        {...motionProps.part("frame")}
      >
        <Image
          src="/editorial/hero-friends.jpg"
          alt={hero.photoAlt}
          fill
          priority
          sizes="(min-width: 48rem) 100vw, 300vw"
          className="-z-10 object-cover object-[46%_50%] brightness-[0.78] md:object-[50%_22%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-linear-to-b from-foreground/55 to-transparent"
        />
        <p
          className="absolute top-4 left-4 max-w-[10.5rem] text-sm leading-snug font-medium text-balance text-paper md:top-6 md:left-6 md:max-w-[17rem] md:text-lg lg:left-[26%]"
          {...motionProps.part("copy")}
        >
          {hero.line}
        </p>
        <div className="absolute top-4 right-4 md:top-6 md:right-6" {...motionProps.part("copy")}>
          <ActionLink href={routes.shop}>{hero.shop}</ActionLink>
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-0.13em] flex flex-col text-[37vw] leading-[0.74] font-bold tracking-[-0.06em] text-paper lowercase md:flex-row md:justify-center md:gap-[0.16em] md:text-[19.3vw]"
          {...motionProps.part("name")}
        >
          <span className="hero-from-left relative" {...motionProps.part("word")}>
            {first.slice(0, DOORWAY)}
            <span className="inline-block" {...motionProps.part("doorway")}>
              {first.charAt(DOORWAY)}
            </span>
            {first.slice(DOORWAY + 1)}
          </span>
          <span className="hero-from-right relative">{second}</span>
        </p>
      </div>
    </section>
  );
}
