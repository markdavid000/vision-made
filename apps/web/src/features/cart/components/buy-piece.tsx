"use client";

import { cartCopy } from "../copy";
import { useBuyPiece } from "../hooks/use-buy-piece";
import type { BuyablePiece } from "../types";

interface BuyPieceProps {
  piece: BuyablePiece;
}

const BUY =
  "cursor-pointer bg-accent text-lg font-semibold tracking-tight text-paper transition-colors hover:bg-accent-hot disabled:cursor-not-allowed disabled:bg-border disabled:text-muted";

export function BuyPiece({ piece }: BuyPieceProps) {
  const {
    dialog,
    phase,
    close,
    onCancel,
    panel,
    handleProps,
    size,
    setSize,
    isSoldOut,
    buy,
    buyIn,
  } = useBuyPiece(piece);
  const action = isSoldOut ? cartCopy.pieceSoldOut : cartCopy.add;
  return (
    <>
      <fieldset>
        <legend className="sr-only">{cartCopy.sizes}</legend>
        <div className="flex flex-wrap gap-2">
          {piece.sizes.map((option) => (
            <label
              key={option.size}
              className="grid h-12 min-w-14 cursor-pointer place-items-center border px-4 font-medium transition-colors hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent has-disabled:cursor-not-allowed has-disabled:text-muted has-disabled:line-through has-disabled:hover:border-border"
            >
              <input
                type="radio"
                name="size"
                value={option.size}
                checked={size === option.size}
                onChange={() => setSize(option.size)}
                disabled={!option.inStock}
                aria-label={option.inStock ? option.size : cartCopy.sizeSoldOut(option.size)}
                className="sr-only"
              />
              {option.size}
            </label>
          ))}
        </div>
      </fieldset>
      <div
        data-bottom-bar=""
        className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t bg-background p-3 pl-4 md:static md:mt-6 md:border-0 md:p-0"
      >
        <p className="min-w-24 text-xl font-semibold tracking-tight md:hidden">{piece.price}</p>
        <button
          type="button"
          disabled={isSoldOut}
          onClick={buy}
          className={`h-13 flex-1 md:h-16 ${BUY}`}
        >
          {action}
        </button>
      </div>
      <dialog
        ref={dialog}
        tabIndex={-1}
        aria-label={cartCopy.chooseSize}
        data-phase={phase}
        data-lenis-prevent=""
        onCancel={onCancel}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="rise-sheet"
      >
        <div ref={panel} className="rise-panel bg-background pb-4 text-foreground">
          <div
            className="relative flex cursor-grab touch-none items-center justify-between px-4 pt-5 pb-3 select-none"
            {...handleProps}
          >
            <span
              aria-hidden="true"
              className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 bg-border"
            />
            <h2 className="text-2xl leading-none font-bold tracking-tighter">
              {cartCopy.chooseSize}
            </h2>
            <button
              type="button"
              onClick={close}
              className="-mr-2 h-11 cursor-pointer px-2 font-medium tracking-tight transition-colors hover:text-accent"
            >
              {cartCopy.close}
            </button>
          </div>
          <ul className="px-4">
            {piece.sizes.map((option) => (
              <li key={option.size} className="border-t">
                <button
                  type="button"
                  disabled={!option.inStock}
                  onClick={() => buyIn(option.size)}
                  className="flex h-16 w-full cursor-pointer items-center justify-between text-3xl font-bold tracking-tighter transition-colors hover:text-accent disabled:cursor-not-allowed disabled:text-muted"
                >
                  {option.size}
                  {option.inStock ? null : (
                    <span className="text-base font-medium tracking-tight">
                      {cartCopy.pieceSoldOut}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
