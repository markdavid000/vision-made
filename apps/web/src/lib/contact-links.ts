import type { SocialNetwork } from "@/config/brand";

const SOCIAL_PROFILE: Record<SocialNetwork, (handle: string) => string> = {
  instagram: (handle) => `https://www.instagram.com/${handle}/`,
  tiktok: (handle) => `https://www.tiktok.com/@${handle}`,
  x: (handle) => `https://x.com/${handle}`,
};

export function whatsappChatLink(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function socialProfileLink(network: SocialNetwork, handle: string): string {
  return SOCIAL_PROFILE[network](handle.replace(/^@/, ""));
}
