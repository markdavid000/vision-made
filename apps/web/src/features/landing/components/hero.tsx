import Link from "next/link";
import type { CSSProperties } from "react";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

interface KineticLineProps {
  text: string;
  start: number;
  side: "left" | "right";
  className?: string;
}

function KineticLine({ text, start, side, className = "" }: KineticLineProps) {
  return (
    <span className={`kinetic-line block ${className}`} {...motionProps.drift(side)}>
      {Array.from(text).map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="kinetic-letter"
          style={{ "--letter": start + index } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const [first, second] = landingCopy.wordmark;
  return (
    <section className="grid min-h-[calc(100dvh-var(--header-height))] grid-cols-12 grid-rows-[auto_1fr_auto] gap-x-4 overflow-hidden px-4 pt-6 pb-24 md:px-8 md:pb-28">
      <p className="col-span-12 font-mono text-xs tracking-widest text-muted uppercase">
        <ScrambleText>{landingCopy.season}</ScrambleText>
      </p>
      <h1 className="col-span-12 self-end text-[min(22vw,30dvh)] leading-[0.8] font-semibold tracking-tighter uppercase">
        <span className="sr-only">{landingCopy.wordmark.join(" ")}</span>
        <span aria-hidden="true" className="block">
          <KineticLine text={first} start={0} side="left" />
          <KineticLine text={second} start={first.length} side="right" className="text-right" />
        </span>
      </h1>
      <div className="col-span-12 mt-6 grid grid-cols-12 gap-x-4 border-t pt-4">
        <p className="col-span-12 text-2xl leading-tight md:col-span-6 md:text-4xl">
          {landingCopy.line}
          <em className="ml-[0.25em] font-serif text-accent">{landingCopy.lineAccent}</em>
        </p>
        <Link
          href={routes.shop}
          className="group col-span-12 mt-4 self-end font-mono text-xs tracking-widest text-accent uppercase hover:text-accent-hot md:col-span-6 md:mt-0 md:text-right"
        >
          <RollText>{landingCopy.shopLink}</RollText>
        </Link>
      </div>
    </section>
  );
}
