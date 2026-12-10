export const categorySlugs = [
  "tracksuits",
  "suits",
  "casual",
  "sportswear",
  "caps",
  "beanies",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export const routes = {
  home: "/",
  category: (slug: CategorySlug) => `/shop/${slug}` as const,
} as const;
