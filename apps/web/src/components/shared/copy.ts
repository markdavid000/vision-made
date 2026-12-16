import type { SocialNetwork } from "@/config/brand";
import type { CategorySlug } from "@/config/routes";

export const sharedCopy = {
  home: "Vision Made home",
  categoriesLabel: "Shop by category",
  menu: { open: "Open the menu", close: "Close the menu", name: "Menu", shut: "Close" },
  contact: "Contact us",
  bottomBar: { label: "Store", home: "Home", shop: "Shop", chat: "Chat" },
  everything: "Everything",
  categories: {
    tracksuits: "Tracksuits",
    suits: "Suits",
    casual: "Casual",
    sportswear: "Sportswear",
    caps: "Caps",
    beanies: "Beanies",
  } satisfies Record<CategorySlug, string>,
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
    line: "Walk in. Get noticed.",
    promise: "Fixed prices. Order from anywhere in the world.",
    rights: "Vision Made. All rights reserved.",
  },
} as const;
