export const brand = {
  whatsappNumber: "+234 814 159 3363",
  social: {
    instagram: "visionmade.placeholder",
    tiktok: "visionmade.placeholder",
    x: "visionmade_placeholder",
  },
} as const;

export type SocialNetwork = keyof typeof brand.social;
