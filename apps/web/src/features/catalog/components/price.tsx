import { formatPrice, type Kobo } from "@/lib/money";

interface PriceProps {
  price: Kobo;
  className?: string;
}

export function Price({ price, className }: PriceProps) {
  return <p className={className}>{formatPrice(price)}</p>;
}
