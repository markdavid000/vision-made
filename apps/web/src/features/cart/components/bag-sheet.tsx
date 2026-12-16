"use client";

import Link from "next/link";
import { routes } from "@/config/routes";
import type { PriceBag } from "@/lib/bag";
import { cartCopy } from "../copy";
import { useBagSheet } from "../hooks/use-bag-sheet";
import { BagRow } from "./bag-row";

interface BagSheetProps {
  priceBag: PriceBag;
}

const ACTION =
  "flex h-14 w-full items-center justify-center bg-accent text-lg font-semibold tracking-tight text-paper transition-colors hover:bg-accent-hot";

export function BagSheet({ priceBag }: BagSheetProps) {
  const {
    dialog,
    panel,
    handleProps,
    phase,
    status,
    shown,
    total,
    canOrder,
    removed,
    close,
    choose,
    onCancel,
    retry,
    undo,
    setQuantity,
  } = useBagSheet(priceBag);
  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label={cartCopy.bag}
      data-phase={phase}
      data-lenis-prevent=""
      onCancel={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="rise-sheet rise-sheet-side"
    >
      <div ref={panel} className="rise-panel flex flex-col bg-background text-foreground">
        <div
          className="relative flex shrink-0 cursor-grab touch-none items-center justify-between px-4 pt-5 pb-2 select-none md:cursor-default md:px-6"
          {...handleProps}
        >
          <span
            aria-hidden="true"
            className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 bg-border md:hidden"
          />
          <h2 className="text-3xl leading-none font-bold tracking-tighter">{cartCopy.bag}</h2>
          <button
            type="button"
            onClick={close}
            className="-mr-2 h-11 cursor-pointer px-2 font-medium tracking-tight transition-colors hover:text-accent"
          >
            {cartCopy.close}
          </button>
        </div>
        <div
          data-scroll-area=""
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 md:px-6"
        >
          {removed ? (
            <p role="status" className="flex items-center justify-between border-b py-2">
              {cartCopy.removed(removed.name)}
              <button
                type="button"
                onClick={undo}
                className="h-11 cursor-pointer px-2 font-semibold text-accent"
              >
                {cartCopy.undo}
              </button>
            </p>
          ) : null}
          {status === "empty" ? (
            <p className="py-10 text-2xl tracking-tight">{cartCopy.empty}</p>
          ) : null}
          {status === "loading" && shown.length === 0 ? (
            <p role="status" className="py-10 text-muted">
              {cartCopy.loading}
            </p>
          ) : null}
          {status === "failed" ? (
            <p role="alert" className="flex items-center justify-between border-b py-2">
              {cartCopy.failed}
              <button
                type="button"
                onClick={retry}
                className="h-11 cursor-pointer px-2 font-semibold text-accent"
              >
                {cartCopy.retry}
              </button>
            </p>
          ) : null}
          <ul>
            {shown.map((line) => (
              <BagRow
                key={`${line.slug} ${line.size}`}
                line={line}
                isChecking={status !== "ready"}
                onQuantity={(quantity) => setQuantity(line, quantity)}
                onVisit={() => choose(line.href)}
              />
            ))}
          </ul>
        </div>
        <div className="shrink-0 px-4 pt-3 pb-4 md:px-6 md:pb-6">
          {status === "empty" ? (
            <Link
              href={routes.shop}
              transitionTypes={["sheet"]}
              onNavigate={() => choose(routes.shop)}
              className={ACTION}
            >
              {cartCopy.shop}
            </Link>
          ) : (
            <>
              <p className="flex items-baseline justify-between pb-3 text-xl font-medium tracking-tight">
                {cartCopy.total}
                <span
                  className={`text-2xl font-semibold transition-opacity ${status === "ready" ? "" : "opacity-40"}`}
                >
                  {total}
                </span>
              </p>
              {canOrder ? (
                <Link
                  href={routes.checkout}
                  transitionTypes={["sheet"]}
                  onNavigate={() => choose(routes.checkout)}
                  className={ACTION}
                >
                  {cartCopy.checkout}
                </Link>
              ) : (
                <button type="button" disabled className={`${ACTION} opacity-40`}>
                  {cartCopy.checkout}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
