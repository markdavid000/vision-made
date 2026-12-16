import type { ProductKind } from "./types";

export const catalogCopy = {
  shopTitle: "Shop",
  everything: "Everything",
  filterLabel: "Show pieces from",
  pieces: (count: number) => (count === 1 ? "1 piece" : `${count} pieces`),
  micro: (code: string, kind: string) => `${code} · ${kind}`,
  soldOut: "Sold out",
  size: "Size",
  sizeSoldOut: (size: string) => `${size}, sold out`,
  addToBag: "Add to bag",
  bagSoon: "The bag opens soon. Until then, order this piece on WhatsApp.",
  orderOnWhatsApp: "Order on WhatsApp",
  whatsappMessage: (code: string, name: string) =>
    `Hello Vision Made, I would like to order ${code}, ${name}. My size is `,
  fixedPrice: "Fixed price. What you see is what you pay.",
  details: "Details",
  code: "Code",
  collection: "Collection",
  breadcrumbLabel: "You are here",
  crumbSeparator: "/",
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
