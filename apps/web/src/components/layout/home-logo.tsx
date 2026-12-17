import Link from "next/link";
import { sharedCopy } from "@/components/shared/copy";
import { LogoMark } from "@/components/shared/logo-mark";
import { routes } from "@/config/routes";

interface HomeLogoProps {
  onNavigate?: () => void;
}

export function HomeLogo({ onNavigate }: HomeLogoProps) {
  return (
    <Link
      href={routes.home}
      aria-label={sharedCopy.home}
      onNavigate={onNavigate}
      className="absolute left-1/2 -translate-x-1/2 p-1.5 transition-colors hover:text-accent"
    >
      <LogoMark className="h-10.5 w-auto md:h-13" />
    </Link>
  );
}
