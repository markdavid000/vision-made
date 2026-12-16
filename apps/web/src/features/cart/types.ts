export interface BuyablePiece {
  slug: string;
  price: string;
  sizes: readonly { size: string; inStock: boolean }[];
}
