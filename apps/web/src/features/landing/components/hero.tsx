import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";
import { ActionLink } from "./action-link";
import { HeroPhotos } from "./hero-photos";

const INNER_I = 3;

export function Hero() {
  const { hero, wordmark } = landingCopy;
  const [first, second] = wordmark;
  return (
    <section>
      <h1 className="sr-only">{hero.title}</h1>
      <div
        className="relative isolate h-[max(34rem,calc(100svh-var(--header-height)))] overflow-clip bg-tone"
        {...motionProps.part("frame")}
      >
        <HeroPhotos />
        <p
          className="absolute top-10 left-4 max-w-[10.5rem] text-sm leading-snug font-medium text-balance text-paper md:top-12 md:left-6 md:max-w-[17rem] md:text-lg lg:left-[26%]"
          {...motionProps.part("copy")}
        >
          {hero.line}
        </p>
        <div className="absolute top-10 right-4 md:top-12 md:right-6" {...motionProps.part("copy")}>
          <ActionLink href={routes.shop}>{hero.shop}</ActionLink>
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-0.13em] flex flex-col items-center text-[39.5vw] leading-[0.74] font-bold tracking-[-0.06em] text-paper lowercase md:flex-row md:items-stretch md:justify-center md:gap-[0.16em] md:text-[19.9vw]"
          {...motionProps.part("name")}
        >
          <span className="hero-from-left relative">
            {first.slice(0, INNER_I)}
            <span className="inline-block" {...motionProps.part("doorway")}>
              {first.charAt(INNER_I)}
            </span>
            {first.slice(INNER_I + 1)}
          </span>
          <span className="hero-from-right relative">
            <span className="inline-block" {...motionProps.part("doorway")}>
              {second.charAt(0)}
            </span>
            {second.slice(1)}
          </span>
        </p>
      </div>
    </section>
  );
}
