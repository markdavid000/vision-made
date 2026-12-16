import { type MotionPart, motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const REPEATS = Array.from({ length: 5 }, (_, index) => index);

interface RibbonProps {
  className: string;
  ink: string;
  track: MotionPart;
}

function Ribbon({ className, ink, track }: RibbonProps) {
  const { ribbons } = landingCopy;
  return (
    <div className={`absolute top-1/2 left-1/2 w-[240vw] md:w-[150vw] ${className}`}>
      <div className={`overflow-hidden ${ink}`} {...motionProps.part("stamp")}>
        <div className="flex w-max" {...motionProps.part(track)}>
          {REPEATS.map((repeat) => (
            <p
              key={repeat}
              className="flex shrink-0 gap-[0.45em] py-[0.16em] pr-[0.45em] font-poster text-[11vw] leading-none whitespace-nowrap uppercase md:text-[4.6vw]"
            >
              <span>{ribbons.name}</span>
              <span>{ribbons.warning}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CrossedRibbons() {
  const { ribbons } = landingCopy;
  return (
    <section
      {...motionProps.scene("ribbons")}
      className="relative isolate h-[58vw] overflow-clip bg-background md:h-[22vw]"
    >
      <p className="sr-only">{ribbons.readable}</p>
      <div aria-hidden="true" className="absolute inset-0" {...motionProps.part("frame")}>
        <Ribbon
          className="-translate-x-1/2 -translate-y-1/2 rotate-[13deg] md:rotate-[6deg]"
          ink="bg-foreground text-background"
          track="track-right"
        />
        <Ribbon
          className="-translate-x-1/2 -translate-y-1/2 -rotate-[7deg] md:-rotate-[3deg]"
          ink="bg-accent text-paper"
          track="track-left"
        />
      </div>
    </section>
  );
}
