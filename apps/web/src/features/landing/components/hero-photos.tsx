"use client";

import Image from "next/image";
import { useCarousel } from "@/hooks/use-carousel";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const PHOTOS = [
  {
    id: "friends",
    src: "/editorial/hero-friends.jpg",
    focus: "object-[46%_50%] md:object-[50%_22%]",
  },
  {
    id: "outdoor",
    src: "/editorial/hero-outdoor.jpg",
    focus: "object-[47%_50%] md:object-[50%_52%]",
  },
  {
    id: "laughing",
    src: "/editorial/hero-laughing.jpg",
    focus: "object-[62%_50%] md:object-[50%_30%]",
  },
] as const;

export function HeroPhotos() {
  const { photos } = landingCopy.hero;
  const { current, previous, moving, paused, show, next, togglePaused } = useCarousel(
    PHOTOS.length
  );

  const pose = (index: number) => {
    if (index === current) {
      return previous !== null && moving ? "z-20 hero-photo-enter" : "z-20";
    }
    if (index === previous) return moving ? "z-10 hero-photo-leave" : "z-10";
    return "z-0";
  };

  return (
    <div role="group" aria-label={photos.label}>
      <div className="absolute inset-0 -z-10 overflow-clip">
        {PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            aria-hidden={index !== current}
            className={`absolute inset-0 overflow-clip ${pose(index)}`}
          >
            <Image
              src={photo.src}
              alt={photos.alts[photo.id]}
              fill
              priority={index === 0}
              sizes="(min-width: 48rem) 100vw, 300vw"
              className={`object-cover brightness-[0.78] ${photo.focus}`}
            />
          </div>
        ))}
        <div className="absolute inset-x-0 top-0 z-30 h-1/3 bg-linear-to-b from-foreground/55 to-transparent" />
      </div>
      <div
        className="absolute inset-x-4 -top-0.5 flex items-center gap-2 text-paper md:inset-x-6 md:top-0.5"
        {...motionProps.part("copy")}
      >
        {PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            aria-label={photos.show[photo.id]}
            aria-current={index === current}
            onClick={() => show(index)}
            className="group flex h-11 flex-1 cursor-pointer items-center"
          >
            <span className="relative block h-0.5 w-full bg-paper/40 transition-colors group-hover:bg-paper/70">
              {index === current && (
                <span
                  data-testid="progress"
                  onAnimationEnd={next}
                  className={`absolute inset-0 origin-left bg-paper ${moving ? "hero-photo-progress" : ""} ${paused ? "[animation-play-state:paused]" : ""}`}
                />
              )}
            </span>
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? photos.play : photos.pause}
          onClick={togglePaused}
          className="-mr-4 flex size-11 cursor-pointer items-center justify-center motion-reduce:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" fill="currentColor" className="size-3">
            <path d={paused ? "M2 1v10l9-5z" : "M2 1h3v10H2zM7 1h3v10H7z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}
