import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { type MotionPart, motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const FIGURE = { src: "/editorial/suit-oxblood-cutout.webp", width: 388, height: 1148 };
const LOOK = "/editorial/suit-oxblood-studio.jpg";

interface WordProps {
  text: string;
  start: number;
  part: MotionPart;
  className?: string;
}

function Word({ text, start, part, className = "" }: WordProps) {
  return (
    <span className={`hero-line block ${className}`} {...motionProps.part(part)}>
      {Array.from(text).map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className="hero-letter"
          style={{ "--letter": start + index } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

interface WordmarkLineProps {
  line: "back" | "front";
}

function WordmarkLine({ line }: WordmarkLineProps) {
  const [first, second] = landingCopy.wordmark;
  const front = line === "front";
  return (
    <span
      aria-hidden="true"
      className={`hero-wordmark pointer-events-none absolute inset-x-0 px-3 md:px-6 ${front ? "top-[calc(14%+0.8em)] z-20 text-right md:top-[calc(5%+0.8em)]" : "top-[14%] z-0 md:top-[5%]"}`}
    >
      <Word
        text={front ? second : first}
        start={front ? first.length : 0}
        part={front ? "back-right" : "back-left"}
      />
    </span>
  );
}

export function Hero() {
  const { hero } = landingCopy;
  return (
    <section
      {...motionProps.scene("depth")}
      className="relative isolate h-[calc(100svh-var(--header-height))] min-h-[36rem] overflow-hidden bg-tone"
    >
      <h1 className="sr-only">{landingCopy.wordmark.join(" ")}</h1>
      <WordmarkLine line="back" />
      <div
        className="absolute inset-x-0 bottom-0 z-10 flex h-[86%] justify-center md:h-[92%]"
        {...motionProps.part("figure")}
      >
        <Image
          src={FIGURE.src}
          alt={hero.figureAlt}
          width={FIGURE.width}
          height={FIGURE.height}
          priority
          sizes="(min-width: 48rem) 32vw, 60vw"
          className="hero-figure h-full w-auto object-contain object-bottom"
        />
      </div>
      <WordmarkLine line="front" />

      <p
        className="bracketed absolute top-4 left-4 z-30 font-mono text-[0.68rem] tracking-widest uppercase md:left-6"
        {...motionProps.part("meta")}
      >
        <ScrambleText>{hero.season}</ScrambleText>
      </p>
      <p
        className="absolute top-4 right-4 z-30 max-w-[11rem] text-right text-sm leading-snug md:right-6 md:max-w-[15rem] md:text-base"
        {...motionProps.part("meta")}
      >
        {hero.line}
        <em className="ml-[0.25em] font-serif text-accent">{hero.lineAccent}</em>
      </p>

      <div
        className="absolute bottom-4 left-4 z-30 hidden items-end gap-3 md:left-6 md:flex"
        {...motionProps.part("meta")}
      >
        <span className="relative hidden h-24 w-16 overflow-hidden bg-foreground md:block">
          <Image src={LOOK} alt="" fill sizes="4rem" className="object-cover" />
        </span>
        <span className="font-mono text-[0.68rem] leading-relaxed tracking-widest uppercase">
          <span className="block text-muted">{hero.look}</span>
          <span className="block">{hero.lookName}</span>
        </span>
      </div>
      <p
        className="absolute bottom-4 left-1/2 z-30 hidden -translate-x-1/2 font-mono text-[0.68rem] tracking-widest text-muted uppercase md:block"
        {...motionProps.part("meta")}
      >
        {hero.scroll}
      </p>
      <div
        className="absolute right-20 bottom-4 z-30 text-right md:right-24"
        {...motionProps.part("meta")}
      >
        <p className="mb-2 hidden font-mono text-[0.68rem] tracking-widest text-muted uppercase md:block">
          {hero.fixed}
        </p>
        <Link
          href={routes.shop}
          className="group inline-flex items-center gap-2 bg-accent px-4 py-3 font-mono text-[0.68rem] tracking-widest text-background uppercase hover:bg-accent-hot"
        >
          <RollText>{hero.shop}</RollText>
          <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
