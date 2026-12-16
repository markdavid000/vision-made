import type { BagLine, PricedBag, PricedLine } from "@/lib/bag";
import { formatPrice, kobo, type Kobo } from "@/lib/money";

interface PieceForSale {
  slug: string;
  name: string;
  href: string;
  photo: string;
  price: Kobo;
  sizes: readonly { size: string; inStock: boolean }[];
}

export function priceLines(lines: readonly BagLine[], pieces: readonly PieceForSale[]): PricedBag {
  const priced: PricedLine[] = [];
  let total = 0;
  for (const line of lines) {
    const piece = pieces.find((candidate) => candidate.slug === line.slug);
    if (!piece) continue;
    const isAvailable = piece.sizes.some(({ size, inStock }) => size === line.size && inStock);
    const lineTotal = piece.price * line.quantity;
    if (isAvailable) total += lineTotal;
    priced.push({
      slug: line.slug,
      size: line.size,
      quantity: line.quantity,
      name: piece.name,
      href: piece.href,
      photo: piece.photo,
      price: formatPrice(kobo(lineTotal)),
      isAvailable,
    });
  }
  return {
    lines: priced,
    total: formatPrice(kobo(total)),
    canOrder: priced.some((line) => line.isAvailable),
  };
}
