import { ScrambleText } from "@/components/shared/scramble-text";
import { motionProps } from "@/lib/motion";
import { landingCopy } from "../copy";

const PHOTO = "/editorial/suit-oxblood-studio.jpg";
const LETTERS_ID = "campaign-letters";

export function CampaignMask() {
  const [first, second] = landingCopy.wordmark;
  const { campaign } = landingCopy;
  return (
    <section
      aria-labelledby="campaign-heading"
      className="section-ink overflow-hidden bg-background px-4 pt-20 pb-24 text-foreground md:px-8 md:pt-28"
    >
      <h2 id="campaign-heading" className="sr-only">
        {campaign.heading}
      </h2>
      <p className="border-b pb-4 font-mono text-xs tracking-widest text-muted uppercase">
        <ScrambleText>{campaign.label}</ScrambleText>
      </p>
      <svg
        viewBox="0 0 1000 560"
        role="img"
        aria-label={campaign.alt}
        className="mt-10 block w-full overflow-hidden md:mt-16"
      >
        <defs>
          <clipPath id={LETTERS_ID}>
            <text
              x="0"
              y="250"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="campaign-letters"
            >
              {first}
            </text>
            <text
              x="0"
              y="530"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="campaign-letters"
            >
              {second}
            </text>
          </clipPath>
        </defs>
        <g clipPath={`url(#${LETTERS_ID})`}>
          <image
            href={PHOTO}
            x="0"
            y="-220"
            width="1000"
            height="1000"
            preserveAspectRatio="xMidYMid slice"
            {...motionProps.zoom}
          />
        </g>
      </svg>
      <div className="mt-10 grid grid-cols-12 gap-x-4 border-t pt-4 md:mt-16">
        <p
          className="col-span-12 font-serif text-3xl leading-tight italic md:col-span-7 md:text-5xl"
          {...motionProps.reveal("lines")}
        >
          {campaign.caption}
        </p>
      </div>
    </section>
  );
}
