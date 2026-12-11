import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { SocialIcon } from "@/components/shared/social-icon";
import { brand, type SocialNetwork } from "@/config/brand";
import { categorySlugs, routes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { socialProfileLink, whatsappChatLink } from "@/lib/contact-links";

const NETWORKS = Object.keys(brand.social) as SocialNetwork[];
const HEADING = "mb-4 font-mono text-xs tracking-widest text-muted uppercase";
const LINK = "transition-colors hover:text-accent-hot focus-visible:text-accent-hot";

export function SiteFooter() {
  return (
    <footer className="section-ink reveal-footer bg-background text-foreground">
      <div className="grid grid-cols-12 gap-x-4 gap-y-10 px-4 pt-16 pb-24 md:px-8 md:pb-10">
        <p className="col-span-12 text-3xl leading-tight md:col-span-6 md:text-5xl">
          {sharedCopy.footer.promise}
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
        <p
          aria-hidden="true"
          className="col-span-12 text-[19vw] leading-[0.8] font-semibold tracking-tighter uppercase"
        >
          {siteConfig.name}
        </p>
        <p className="col-span-12 border-t pt-4 font-mono text-xs tracking-widest text-muted uppercase">
          {sharedCopy.footer.rights}
        </p>
      </div>
    </footer>
  );
}
