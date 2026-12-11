import Image from "next/image";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const PHOTOS = [
  "/editorial/suit-black-studio.jpg",
  "/editorial/casual-denim-studio.jpg",
  "/editorial/tracksuit-grey-studio.jpg",
  "/editorial/suit-blue-studio.jpg",
  "/editorial/casual-white-studio.jpg",
] as const;

export function Lookbook() {
  const { lookbook } = landingCopy;
  const looks = lookbook.looks.map((look, index) => ({ ...look, photo: PHOTOS[index] }));
  return (
    <section
      aria-labelledby="lookbook-heading"
      className="section-ink bg-background text-foreground"
    >
      <div className="grid grid-cols-12 gap-x-4 gap-y-6 px-4 pt-20 pb-12 md:px-8 md:pt-28">
        <h2
          id="lookbook-heading"
          className="col-span-12 text-[19vw] leading-[0.8] font-semibold tracking-tighter uppercase md:col-span-8 md:text-[12vw]"
          {...motionProps.reveal("lines")}
        >
          {lookbook.heading}
        </h2>
        <p className="col-span-12 self-end font-serif text-2xl italic md:col-span-4 md:text-right md:text-3xl">
          {lookbook.intro}
        </p>
      </div>
      <ol
        className="group/sequence relative grid gap-px border-t data-pinned:block data-pinned:h-[calc(100dvh-var(--header-height))] data-pinned:overflow-hidden"
        {...motionProps.sequence}
      >
        {looks.map((look, index) => (
          <li
            key={look.photo}
            className="grid bg-background group-data-pinned/sequence:absolute group-data-pinned/sequence:inset-0 group-data-pinned/sequence:h-full group-data-pinned/sequence:grid-rows-[1fr_auto] md:h-[calc(100dvh-var(--header-height))] md:grid-cols-12 md:group-data-pinned/sequence:grid-rows-1"
            {...motionProps.slide}
          >
            <div className="relative aspect-4/5 overflow-hidden bg-tone group-data-pinned/sequence:aspect-auto group-data-pinned/sequence:min-h-0 md:col-span-6 md:aspect-auto">
              <Image
                src={look.photo}
                alt={look.alt}
                fill
                sizes="(min-width: 48rem) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-end justify-between gap-4 p-4 pr-20 md:col-span-6 md:flex-col md:items-start md:p-8 md:pr-8">
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                {lookbook.counter(index + 1, looks.length)}
              </p>
              <p className="text-right text-3xl leading-none font-semibold tracking-tighter uppercase md:text-left md:text-[6vw] md:leading-[0.85]">
                {look.name}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
