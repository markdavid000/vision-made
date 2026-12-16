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
  shop: "/shop",
  checkout: "/checkout",
  category: (slug: CategorySlug) => `/shop/${slug}` as const,
  product: (category: CategorySlug, slug: string) => `/shop/${category}/${slug}` as const,
} as const;
