export interface BagLine {
  slug: string;
  size: string;
  quantity: number;
}

export interface PricedLine extends BagLine {
  name: string;
  href: string;
  photo: string;
  price: string;
  isAvailable: boolean;
}

export interface PricedBag {
  lines: PricedLine[];
  total: string;
  canOrder: boolean;
}

export type PriceBag = (lines: readonly BagLine[]) => Promise<PricedBag>;

export const MOST_OF_ONE = 10;
const MOST_LINES = 50;

function isLine(value: unknown): value is BagLine {
  if (typeof value !== "object" || value === null) return false;
  const { slug, size, quantity } = value as Partial<Record<keyof BagLine, unknown>>;
  return (
    typeof slug === "string" &&
    typeof size === "string" &&
    Number.isInteger(quantity) &&
    Number(quantity) >= 1 &&
    Number(quantity) <= MOST_OF_ONE
  );
}

export function bagLines(value: unknown): BagLine[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(isLine)
    .slice(0, MOST_LINES)
    .map(({ slug, size, quantity }) => ({ slug, size, quantity }));
}

export function isSameLine(one: BagLine, other: BagLine): boolean {
  return one.slug === other.slug && one.size === other.size;
}

export function addToLines(lines: readonly BagLine[], added: BagLine): BagLine[] {
  if (!lines.some((line) => isSameLine(line, added))) return [...lines, added];
  return lines.map((line) =>
    isSameLine(line, added)
      ? { ...line, quantity: Math.min(line.quantity + added.quantity, MOST_OF_ONE) }
      : line
  );
}

export function changeQuantity(
  lines: readonly BagLine[],
  changed: BagLine,
  quantity: number
): BagLine[] {
  if (quantity < 1) return lines.filter((line) => !isSameLine(line, changed));
  return lines.map((line) =>
    isSameLine(line, changed) ? { ...line, quantity: Math.min(quantity, MOST_OF_ONE) } : line
  );
}

export function countPieces(lines: readonly BagLine[]): number {
  return lines.reduce((count, line) => count + line.quantity, 0);
}
