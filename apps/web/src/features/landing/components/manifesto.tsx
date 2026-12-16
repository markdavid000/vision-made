import Image from "next/image";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

interface InlinePhotoProps {
  src: string;
}

function InlinePhoto({ src }: InlinePhotoProps) {
  return (
    <span className="relative mx-[0.18em] inline-block h-[0.76em] w-[1.15em] overflow-hidden bg-tone align-[-0.06em]">
      <Image src={src} alt="" fill sizes="8rem" className="object-cover" />
    </span>
  );
}

export function Manifesto() {
  const { manifesto } = landingCopy;
  return (
    <section
      className="px-4 py-24 group-data-open/opening:absolute group-data-open/opening:inset-0 group-data-open/opening:flex group-data-open/opening:items-center group-data-open/opening:py-0 md:px-8 md:py-40 md:group-data-open/opening:py-0"
      {...motionProps.part("room")}
    >
      <p
        className="text-[10.4vw] leading-[1.02] font-light tracking-tight md:text-[5.6vw]"
        {...motionProps.part("sentence")}
      >
        {manifesto.before}
        <InlinePhoto src="/editorial/suit-tan-studio.jpg" />
        {manifesto.afterFirst}
        <InlinePhoto src="/editorial/tracksuit-pink-studio.jpg" />
        {manifesto.afterSecond}
      </p>
    </section>
  );
}
