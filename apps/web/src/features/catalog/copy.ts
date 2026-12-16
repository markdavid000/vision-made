import type { CategorySlug } from "@/config/routes";
import type { ProductKind } from "./types";

export const catalogCopy = {
  shopTitle: "Shop",
  filterLabel: "Show pieces from",
  pieces: (count: number) => (count === 1 ? "1 piece" : `${count} pieces`),
  openings: {
    shop: "A man in a plaid jacket and two women in warm knitted jumpers, laughing together",
    tracksuits: "Model in a pink tracksuit, hands on hips, against a pink backdrop",
    suits: "Model in a tan three piece suit and red tie, smiling",
    casual: "Model in a white set, sitting on a black leather sofa",
    sportswear: "Model in a pale training set, looking down",
    caps: "Model in a white and black trucker cap, one hand on his chin",
    beanies: "Three men in beanies and padded jackets, standing together",
  } satisfies Record<CategorySlug | "shop", string>,
  soldOut: "Sold out",
  search: {
    open: "Search",
    close: "Close",
    field: "Search for a piece",
    hint: "Black suit, beanie...",
    none: "We could not find that. Try a colour, or a type of clothing.",
  },
  fixedPrice: "Fixed price. What you see is what you pay.",
  itemCode: (code: string) => `Item ${code}`,
  more: (category: string) => `More ${category.toLowerCase()}`,
  photos: {
    open: (alt: string) => `Open photo: ${alt}`,
    show: (number: number, count: number) => `Show photo ${number} of ${count}`,
    viewer: "Photo, full screen",
    closer: "Look closer",
    further: "See the whole photo",
    close: "Close",
  },
  emptyCategory: "Nothing here yet. New pieces are on the way.",
  kinds: {
    "tracksuit-top": "Tracksuit top",
    "tracksuit-trousers": "Tracksuit trousers",
    suit: "Suit",
    casual: "Casual",
    sportswear: "Sportswear",
    cap: "Cap",
    beanie: "Beanie",
  } satisfies Record<ProductKind, string>,
} as const;
