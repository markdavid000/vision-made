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
      <div className="grid grid-cols-12 gap-x-4">
        <p className="bracketed col-span-12 font-mono text-[0.68rem] tracking-widest text-muted uppercase md:col-span-3">
          {manifesto.label}
        </p>
        <p
          className="col-span-12 mt-8 text-[9vw] leading-[1.02] font-light tracking-tight md:col-span-9 md:mt-0 md:text-[4.6vw]"
          {...motionProps.words}
        >
          {manifesto.before}
          <InlinePhoto src="/editorial/suit-tan-studio.jpg" />
          {manifesto.afterFirst}
          <InlinePhoto src="/editorial/tracksuit-pink-studio.jpg" />
          {manifesto.afterSecond}
        </p>
      </div>
    </section>
  );
}
