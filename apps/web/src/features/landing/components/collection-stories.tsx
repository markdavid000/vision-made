import Image from "next/image";
import Link from "next/link";
import { RollText } from "@/components/shared/roll-text";
import { ScrambleText } from "@/components/shared/scramble-text";
import { routes } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const STORIES = [
  { slug: "suits", photo: "/editorial/suit-tan-studio.jpg", copy: landingCopy.stories.suits },
  {
    slug: "tracksuits",
    photo: "/editorial/tracksuit-pink-studio.jpg",
    copy: landingCopy.stories.tracksuits,
  },
  { slug: "casual", photo: "/editorial/casual-black-studio.jpg", copy: landingCopy.stories.casual },
] as const;

export function CollectionStories() {
  return (
    <section aria-labelledby="stories-heading" className="px-4 pt-20 md:px-8 md:pt-28">
      <h2
        id="stories-heading"
        className="pb-4 font-mono text-xs tracking-widest text-muted uppercase"
      >
        <ScrambleText>{landingCopy.stories.heading}</ScrambleText>
      </h2>
      <span aria-hidden="true" className="block h-px origin-left bg-border" {...motionProps.line} />
      {STORIES.map((story, index) => {
        const flipped = index % 2 === 1;
        return (
          <article
            key={story.slug}
            aria-labelledby={`story-${story.slug}`}
            className="grid grid-cols-12 gap-x-4 gap-y-8 pt-12 md:gap-y-20 md:pt-20"
          >
            <div
              className={`relative col-span-12 aspect-3/4 overflow-hidden bg-tone md:col-span-6 ${flipped ? "md:order-2 md:col-start-7" : ""}`}
              {...motionProps.reveal("mask")}
            >
              <div className="absolute inset-0" {...motionProps.parallax}>
                <Image
                  src={story.photo}
                  alt={story.copy.alt}
                  fill
                  sizes="(min-width: 48rem) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              className={`col-span-12 flex flex-col justify-between gap-8 md:col-span-5 ${flipped ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
            >
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                {landingCopy.number(index + 1)}
              </p>
              <div>
                <h3
                  id={`story-${story.slug}`}
                  className="text-[15vw] leading-[0.85] font-semibold tracking-tighter uppercase md:text-[7.5vw]"
                  {...motionProps.reveal("lines")}
                >
                  {story.copy.title}
                </h3>
                <p className="mt-2 font-serif text-3xl text-accent italic md:text-5xl">
                  {story.copy.accent}
                </p>
                <p
                  className="mt-6 max-w-md text-lg leading-relaxed"
                  {...motionProps.reveal("fade")}
                >
                  {story.copy.body}
                </p>
              </div>
              <Link
                href={routes.category(story.slug)}
                className="group self-start font-mono text-xs tracking-widest text-accent uppercase hover:text-accent-hot"
              >
                <RollText>{story.copy.link}</RollText>
              </Link>
            </div>
            <span
              aria-hidden="true"
              className="order-last col-span-12 block h-px origin-left bg-border"
              {...motionProps.line}
            />
          </article>
        );
      })}
    </section>
  );
}
