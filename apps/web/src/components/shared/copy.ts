import type { SocialNetwork } from "@/config/brand";
import type { CategorySlug } from "@/config/routes";

export const sharedCopy = {
  home: "Vision Made home",
  categoriesLabel: "Shop by category",
  categories: {
    tracksuits: "Tracksuits",
    suits: "Suits",
    casual: "Casual",
    sportswear: "Sportswear",
    caps: "Caps",
    beanies: "Beanies",
  } satisfies Record<CategorySlug, string>,
  whatsappButton: "Chat with us on WhatsApp",
  whatsappGreeting: "Hello Vision Made, I have a question.",
  socialNames: {
    instagram: "Instagram",
    tiktok: "TikTok",
    x: "X",
  } satisfies Record<SocialNetwork, string>,
  footer: {
    shop: "Shop",
    help: "Help",
    follow: "Follow",
    chat: "Chat on WhatsApp",
    promise: "Fixed prices. Order from anywhere in the world.",
    rights: "Vision Made. All rights reserved.",
  },
} as const;
