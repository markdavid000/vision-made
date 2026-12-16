import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { SocialIcon } from "@/components/shared/social-icon";
import { brand, type SocialNetwork } from "@/config/brand";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { motionProps } from "@/lib/motion";
import { socialProfileLink, whatsappChatLink } from "@/lib/contact-links";

const NETWORKS = Object.keys(brand.social) as SocialNetwork[];
const HEADING = "sr-only mb-4 text-sm text-muted md:not-sr-only md:mb-4";
const LINK =
  "inline-flex min-h-11 items-center transition-colors hover:text-accent-hot focus-visible:text-accent-hot md:min-h-0";

export function SiteFooter() {
  return (
    <footer
      {...motionProps.scene("rise")}
      className="section-ink reveal-footer overflow-clip bg-background text-foreground"
    >
      <div className="grid grid-cols-12 gap-x-4 gap-y-2 px-4 pt-9 pb-3 md:gap-y-10 md:px-8 md:pt-20 md:pb-24">
        <p className="col-span-12 pb-2 font-serif text-[13.4vw] leading-[0.92] tracking-tight whitespace-nowrap md:col-span-6 md:pb-0 md:text-[6.4vw] md:whitespace-normal">
          {sharedCopy.footer.line}
        </p>
        <nav aria-label={sharedCopy.footer.shop} className="col-span-12 md:col-span-2">
          <h2 className={HEADING}>{sharedCopy.footer.shop}</h2>
          <ul className="grid grid-cols-3 gap-x-4 md:block md:space-y-2">
            {categorySlugs.map((slug) => (
              <li key={slug}>
                <Link href={routes.category(slug)} className={LINK}>
                  {sharedCopy.categories[slug]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-6 md:col-span-2">
          <h2 className={HEADING}>{sharedCopy.footer.help}</h2>
          <a
            href={whatsappChatLink(brand.whatsappNumber, sharedCopy.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            {sharedCopy.footer.chat}
          </a>
        </div>
        <div className="col-span-6 md:col-span-2">
          <h2 className={HEADING}>{sharedCopy.footer.follow}</h2>
          <ul className="-mr-3 flex justify-end md:mr-0 md:flex-col md:gap-2">
            {NETWORKS.map((network) => (
              <li key={network}>
                <a
                  href={socialProfileLink(network, brand.social[network])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`min-w-11 justify-center gap-2 md:min-w-0 md:justify-start ${LINK}`}
                >
                  <SocialIcon name={network} className="size-5 md:size-4" />
                  <span className="sr-only md:not-sr-only">{sharedCopy.socialNames[network]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-4 flex flex-col gap-1 border-t py-3 text-sm md:mx-8 md:flex-row md:justify-between md:gap-2 md:py-5 md:text-base">
        <p>{sharedCopy.footer.promise}</p>
        <p className="text-muted">{sharedCopy.footer.rights}</p>
      </div>
      <div
        aria-hidden="true"
        className="flex h-[0.43em] justify-center overflow-hidden text-[16.35vw] leading-[0.74] font-bold tracking-[-0.045em] whitespace-nowrap text-border uppercase md:mt-6"
        {...motionProps.part("frame")}
      >
        <span className="block shrink-0" {...motionProps.part("word")}>
          {siteConfig.name}
        </span>
      </div>
    </footer>
  );
}
