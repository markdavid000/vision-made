import Image from "next/image";
import Link from "next/link";
import { MOST_OF_ONE, type PricedLine } from "@/lib/bag";
import { cartCopy } from "../copy";

interface BagRowProps {
  line: PricedLine;
  isChecking: boolean;
  onQuantity: (quantity: number) => void;
  onVisit: () => void;
}

const STEP =
  "grid size-11 cursor-pointer place-items-center text-xl transition-colors hover:text-accent disabled:cursor-default disabled:text-border";

export function BagRow({ line, isChecking, onQuantity, onVisit }: BagRowProps) {
  return (
    <li className="flex gap-4 border-b py-4">
      <Link
        href={line.href}
        transitionTypes={["sheet"]}
        onNavigate={onVisit}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block h-32 w-24 shrink-0 overflow-hidden bg-tone"
      >
        <Image
          src={line.photo}
          alt=""
          fill
          sizes="6rem"
          className="object-cover mix-blend-multiply"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={line.href}
            transitionTypes={["sheet"]}
            onNavigate={onVisit}
            className="text-lg leading-tight font-medium tracking-tight transition-colors hover:text-accent"
          >
            {line.name}
          </Link>
          <p className={`font-medium transition-opacity ${isChecking ? "opacity-40" : ""}`}>
            {line.price}
          </p>
        </div>
        <p className="mt-1 text-muted">{cartCopy.size(line.size)}</p>
        {line.isAvailable ? null : <p className="mt-1">{cartCopy.soldOut}</p>}
        <div className="mt-auto -mb-1 flex items-center justify-between">
          <div className="-ml-3.5 flex items-center">
            <button
              type="button"
              aria-label={cartCopy.less(line.name)}
              onClick={() => onQuantity(line.quantity - 1)}
              className={STEP}
            >
              {cartCopy.minus}
            </button>
            <span className="min-w-6 text-center font-medium tabular-nums">{line.quantity}</span>
            <button
              type="button"
              aria-label={cartCopy.more(line.name)}
              disabled={line.quantity >= MOST_OF_ONE}
              onClick={() => onQuantity(line.quantity + 1)}
              className={STEP}
            >
              {cartCopy.plus}
            </button>
          </div>
          <button
            type="button"
            aria-label={cartCopy.removeNamed(line.name)}
            onClick={() => onQuantity(0)}
            className="h-11 cursor-pointer text-muted underline underline-offset-4 transition-colors hover:text-accent"
          >
            {cartCopy.remove}
          </button>
        </div>
      </div>
    </li>
  );
}
