import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { SocialIcon } from "@/components/shared/social-icon";
import { brand, type SocialNetwork } from "@/config/brand";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { motionProps } from "@/lib/motion";
import { socialProfileLink, whatsappChatLink } from "@/lib/contact-links";

const NETWORKS = Object.keys(brand.social) as SocialNetwork[];
const HEADING = "mb-4 text-sm text-muted";
const LINK = "transition-colors hover:text-accent-hot focus-visible:text-accent-hot";

export function SiteFooter() {
  return (
    <footer
      {...motionProps.scene("rise")}
      className="section-ink reveal-footer overflow-clip bg-background text-foreground"
    >
      <div className="grid grid-cols-12 gap-x-4 gap-y-10 px-4 pt-14 pb-12 md:px-8 md:pt-20 md:pb-24">
        <p className="col-span-12 font-serif text-[15vw] leading-[0.92] tracking-tight md:col-span-6 md:text-[6.4vw]">
          {sharedCopy.footer.line}
        </p>
        <nav aria-label={sharedCopy.footer.shop} className="col-span-6 md:col-span-2">
          <h2 className={HEADING}>{sharedCopy.footer.shop}</h2>
          <ul className="space-y-2">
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
        <div className="col-span-12 md:col-span-2">
          <h2 className={HEADING}>{sharedCopy.footer.follow}</h2>
          <ul className="flex gap-4 md:flex-col md:gap-2">
            {NETWORKS.map((network) => (
              <li key={network}>
                <a
                  href={socialProfileLink(network, brand.social[network])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 ${LINK}`}
                >
                  <SocialIcon name={network} className="size-4" />
                  {sharedCopy.socialNames[network]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-4 flex flex-col gap-2 border-t py-5 text-sm md:mx-8 md:flex-row md:justify-between md:text-base">
        <p>{sharedCopy.footer.promise}</p>
        <p className="text-muted">{sharedCopy.footer.rights}</p>
      </div>
      <div
        aria-hidden="true"
        className="mt-4 flex h-[0.43em] justify-center overflow-hidden text-[21vw] leading-[0.74] font-bold tracking-[-0.045em] whitespace-nowrap text-border uppercase md:mt-6 md:text-[16.35vw]"
        {...motionProps.part("frame")}
      >
        <span className="block shrink-0" {...motionProps.part("word")}>
          {siteConfig.name}
        </span>
      </div>
    </footer>
  );
}
