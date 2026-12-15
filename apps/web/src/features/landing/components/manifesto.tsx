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
    <section className="px-4 py-24 md:px-8 md:py-40">
      <p
        className="text-[9vw] leading-[1.02] font-light tracking-tight md:text-[5.6vw]"
        {...motionProps.words}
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
