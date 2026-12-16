"use client";

import Image from "next/image";
import { catalogCopy } from "../copy";
import { usePhotoSwipe } from "../hooks/use-photo-swipe";
import { usePhotoViewer } from "../hooks/use-photo-viewer";
import type { Product } from "../types";
import { PiecePhoto } from "./piece-photo";

interface ProductGalleryProps {
  slug: string;
  images: Product["images"];
}

export function ProductGallery({ slug, images }: ProductGalleryProps) {
  const { photos } = catalogCopy;
  const { row, current, followSwipe, show } = usePhotoSwipe();
  const { dialog, phase, close, onCancel, viewed, isClose, view, toggleClose } =
    usePhotoViewer(slug);
  const shown = images[viewed] ?? images[0];
  return (
    <div className="relative">
      <PiecePhoto slug={slug}>
        <div
          ref={row}
          onScroll={followSwipe}
          className="flex snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain bg-tone md:block md:space-y-4 md:overflow-visible md:bg-transparent"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={photos.open(image.alt)}
              onClick={() => view(index)}
              className="relative block h-[calc(100svh-var(--header-height)-11rem)] min-h-80 w-full shrink-0 cursor-zoom-in snap-center overflow-hidden bg-tone md:aspect-3/4 md:h-auto"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 48rem) 58vw, 120vw"
                className="object-cover mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      </PiecePhoto>
      {images.length > 1 ? (
        <div className="absolute inset-x-4 bottom-0 flex gap-2 md:hidden">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={photos.show(index + 1, images.length)}
              aria-current={index === current}
              onClick={() => show(index)}
              className="group flex h-11 flex-1 items-center"
            >
              <span className="block h-0.5 w-full bg-foreground/25 transition-colors group-aria-[current=true]:bg-foreground" />
            </button>
          ))}
        </div>
      ) : null}
      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-label={photos.viewer}
        data-phase={phase}
        data-lenis-prevent=""
        onCancel={onCancel}
        className="photo-viewer bg-background text-foreground"
      >
        <div data-scroll-area="" className="size-full overflow-auto overscroll-contain">
          <button
            type="button"
            aria-label={isClose ? photos.further : photos.closer}
            onClick={toggleClose}
            className={`relative block ${isClose ? "h-[200%] w-[200%] cursor-zoom-out" : "size-full cursor-zoom-in"}`}
          >
            <Image src={shown.src} alt={shown.alt} fill sizes="200vw" className="object-contain" />
          </button>
        </div>
        <button
          type="button"
          onClick={close}
          className="absolute top-3 right-3 h-11 cursor-pointer bg-background px-4 font-medium tracking-tight transition-colors hover:text-accent"
        >
          {photos.close}
        </button>
      </dialog>
    </div>
  );
}
