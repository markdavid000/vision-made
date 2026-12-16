"use client";

import { useBag } from "@/hooks/use-bag";
import { openBag } from "@/lib/bag-store";
import { cartCopy } from "../copy";
import { BagIcon } from "./bag-icon";

interface BagButtonProps {
  className: string;
  showName?: boolean;
}

export function BagButton({ className, showName = false }: BagButtonProps) {
  const { count } = useBag();
  return (
    <button
      type="button"
      aria-label={cartCopy.openBag(count)}
      aria-haspopup="dialog"
      onClick={openBag}
      className={`cursor-pointer transition-colors hover:text-accent ${className}`}
    >
      <span className="relative">
        <BagIcon />
        {count > 0 ? (
          <span
            key={count}
            className="bag-count absolute -top-1.5 -right-2 grid h-4.5 min-w-4.5 place-items-center bg-accent px-1 text-xs leading-none font-semibold text-paper tabular-nums"
          >
            {count}
          </span>
        ) : null}
      </span>
      {showName ? <span>{cartCopy.bag}</span> : null}
    </button>
  );
}
