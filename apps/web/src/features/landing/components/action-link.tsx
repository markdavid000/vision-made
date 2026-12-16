import Link from "next/link";
import { ArrowIcon } from "@/components/shared/arrow-icon";
import { RollText } from "@/components/shared/roll-text";

interface ActionLinkProps {
  href: string;
  children: string;
}

export function ActionLink({ href, children }: ActionLinkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 bg-accent px-6 py-4 text-base leading-none font-semibold tracking-tight whitespace-nowrap text-paper transition-colors hover:bg-accent-hot md:px-7 md:py-5 md:text-lg"
    >
      <RollText>{children}</RollText>
      <ArrowIcon />
    </Link>
  );
}
