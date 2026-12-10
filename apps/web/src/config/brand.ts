export const brand = {
  whatsappNumber: "+234 000 000 0000",
  social: {
    instagram: "visionmade.placeholder",
    tiktok: "visionmade.placeholder",
    x: "visionmade_placeholder",
  },
} as const;

export type SocialNetwork = keyof typeof brand.social;
