import Image from "next/image";
import { routes } from "@/config/routes";
import { landingCopy } from "../copy";
import { ActionLink } from "./action-link";

export function Hero() {
  const { hero, wordmark } = landingCopy;
  return (
    <section className="px-2 pb-2 md:px-3 md:pb-3">
      <h1 className="sr-only">{hero.title}</h1>
      <div className="relative isolate h-[calc(max(34rem,100svh-var(--header-height))-0.75rem)] overflow-clip bg-tone">
        <Image
          src="/editorial/hero-outdoor.jpg"
          alt={hero.photoAlt}
          fill
          priority
          sizes="(min-width: 48rem) 100vw, 300vw"
          className="-z-10 object-cover object-[47%_50%] brightness-[0.78] md:object-[50%_52%]"
        />
        <p
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-0.13em] flex flex-col text-[37vw] leading-[0.74] font-bold tracking-[-0.06em] text-accent lowercase md:flex-row md:justify-center md:gap-[0.16em] md:text-[19.3vw]"
        >
          {wordmark.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </p>
        <p className="absolute top-4 left-4 max-w-[10.5rem] text-sm leading-snug font-medium text-balance md:top-6 md:left-6 md:max-w-[17rem] md:text-lg">
          {hero.line}
        </p>
        <div className="absolute top-4 right-4 md:top-6 md:right-6">
          <ActionLink href={routes.shop}>{hero.shop}</ActionLink>
        </div>
      </div>
    </section>
  );
}
