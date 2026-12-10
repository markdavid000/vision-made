import { sharedCopy } from "@/components/shared/copy";
import { SocialIcon } from "@/components/shared/social-icon";
import { brand } from "@/config/brand";
import { whatsappChatLink } from "@/lib/contact-links";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappChatLink(brand.whatsappNumber, sharedCopy.whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sharedCopy.whatsappButton}
      title={sharedCopy.whatsappButton}
      className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center bg-accent text-background transition-colors hover:bg-accent-hot focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:right-8 md:bottom-8"
    >
      <SocialIcon name="whatsapp" className="size-6" />
    </a>
  );
}
