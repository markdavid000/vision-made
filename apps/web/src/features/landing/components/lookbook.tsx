import Image from "next/image";
import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { routes } from "@/config/routes";
import { motionProps, type UnfoldSide } from "@/lib/motion";
import { landingCopy } from "../copy";
import type { LandingPiece } from "../types";

interface Tile {
  cell: string;
  focus: string;
  sizes: string;
  side: UnfoldSide;
}

const OPENING: readonly Tile[] = [
  {
    cell: "col-span-2 aspect-square md:col-span-6 md:row-span-2 md:aspect-auto",
    focus: "object-[50%_40%]",
    sizes: "(min-width: 48rem) 47vw, 94vw",
    side: "right",
  },
  {
    cell: "col-span-2 aspect-[1.6] md:col-span-6 md:aspect-auto",
    focus: "object-[50%_10%]",
    sizes: "(min-width: 48rem) 47vw, 94vw",
    side: "right",
  },
  {
    cell: "aspect-[4/5] md:col-span-3 md:aspect-auto",
    focus: "object-top",
    sizes: "(min-width: 48rem) 28vw, 47vw",
    side: "down",
  },
  {
    cell: "aspect-[4/5] md:col-span-3 md:aspect-auto",
    focus: "object-[50%_60%]",
    sizes: "(min-width: 48rem) 28vw, 47vw",
    side: "right",
  },
];

const SOFA: Tile = {
  cell: "col-span-2 aspect-square md:col-span-8 md:row-span-2 md:aspect-auto",
  focus: "object-[50%_62%]",
  sizes: "(min-width: 48rem) 63vw, 94vw",
  side: "down",
};

const CLOSING: readonly Tile[] = [
  {
    cell: "aspect-[4/5] md:col-span-4 md:aspect-auto",
    focus: "object-[50%_22%]",
    sizes: "(min-width: 48rem) 32vw, 47vw",
    side: "right",
  },
  {
    cell: "aspect-[4/5] md:col-span-4 md:aspect-auto",
    focus: "object-[50%_30%]",
    sizes: "(min-width: 48rem) 32vw, 47vw",
    side: "down",
  },
];

interface ShotProps {
  href: string;
  name: string;
  detail: string;
  image: LandingPiece["image"];
  tile: Tile;
}

function Shot({ href, name, detail, image, tile }: ShotProps) {
  return (
    <Link
      href={href}
      className={`group pointer-events-auto relative block overflow-hidden ${tile.cell}`}
    >
      <span
        className="absolute inset-0 block overflow-hidden"
        {...motionProps.part("photo")}
        {...motionProps.unfold(tile.side)}
      >
        <span className="absolute inset-0 block" {...motionProps.part("picture")}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={tile.sizes}
            className={`object-cover transition-transform duration-1000 group-hover:scale-[1.03] ${tile.focus}`}
          />
        </span>
      </span>
      <span className="sr-only">{landingCopy.lookbook.photoLabel(name, detail)}</span>
    </Link>
  );
}

interface PiecesProps {
  pieces: readonly LandingPiece[];
  tiles: readonly Tile[];
}

function Pieces({ pieces, tiles }: PiecesProps) {
  return (
    <>
      {pieces.map((piece, index) => (
        <Shot
          key={piece.href}
          href={piece.href}
          name={piece.name}
          detail={piece.price}
          image={piece.image}
          tile={tiles[index]}
        />
      ))}
    </>
  );
}

interface LookbookProps {
  pieces: readonly LandingPiece[];
}

export function Lookbook({ pieces }: LookbookProps) {
  const { lookbook } = landingCopy;
  const bento = "grid grid-cols-2 gap-2 md:auto-rows-[27vw] md:grid-cols-12 md:gap-[1.2vw]";
  return (
    <section
      aria-labelledby="lookbook-heading"
      className="pointer-events-none relative z-10 px-[3vw] pb-[4vw] has-data-overlap:-mt-[max(34rem,calc(100svh-var(--header-height)))]"
    >
      <div {...motionProps.scene("load")} className="relative pt-10 md:pt-16">
        <h2 id="lookbook-heading" className="sr-only">
          {lookbook.heading}
        </h2>
        <span
          aria-hidden="true"
          className="load-count absolute top-[14vh] left-1/2 -translate-x-1/2 text-sm font-medium tabular-nums"
          {...motionProps.part("count")}
        />
        <p
          aria-hidden="true"
          className="load-name pointer-events-none relative z-10 text-center font-serif"
          {...motionProps.part("name")}
        >
          <span className="text-foreground/10">{lookbook.heading}</span>
          <span className="absolute inset-0" {...motionProps.part("fill")}>
            {lookbook.heading}
          </span>
        </p>
        <p
          className="mx-auto mt-10 text-center text-[min(3.9vw,1.125rem)] leading-tight font-medium tracking-tight whitespace-nowrap md:mt-14 md:text-xl"
          {...motionProps.part("copy")}
        >
          {lookbook.intro}
        </p>
        <div className={`${bento} mt-12 md:mt-20`}>
          <Pieces pieces={pieces.slice(0, OPENING.length)} tiles={OPENING} />
        </div>
      </div>

      <div className={`${bento} mt-2 md:mt-[1.2vw]`} {...motionProps.reveal("unfold")}>
        <Shot
          href={routes.category("casual")}
          name={sharedCopy.categories.casual}
          detail={lookbook.shop}
          image={{ src: "/editorial/casual-white-studio.jpg", alt: lookbook.sofaAlt }}
          tile={SOFA}
        />
        <Pieces pieces={pieces.slice(OPENING.length)} tiles={CLOSING} />
      </div>
    </section>
  );
}
