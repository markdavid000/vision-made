"use client";

import Link from "next/link";
import { routes } from "@/config/routes";
import type { PriceBag } from "@/lib/bag";
import { checkoutCopy } from "../copy";
import { useCheckout } from "../hooks/use-checkout";
import { ACTION } from "./action-bar";
import { DeliveryForm } from "./delivery-form";
import { OrderReview } from "./order-review";

interface CheckoutProps {
  priceBag: PriceBag;
}

const TITLES = {
  delivery: checkoutCopy.deliveryTitle,
  review: checkoutCopy.reviewTitle,
  sent: checkoutCopy.sentTitle,
} as const;

export function Checkout({ priceBag }: CheckoutProps) {
  const checkout = useCheckout(priceBag);
  const { status, bag, step } = checkout;

  if (status === "empty") {
    return (
      <div className="mx-auto min-h-[60svh] max-w-xl px-4 pt-10 pb-12">
        <h1 className="text-5xl leading-none font-bold tracking-tighter">{checkoutCopy.empty}</h1>
        <Link href={routes.shop} className={`${ACTION} mt-8`}>
          {checkoutCopy.shop}
        </Link>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div role="alert" className="mx-auto min-h-[60svh] max-w-xl px-4 pt-10 pb-12">
        <h1 className="text-3xl leading-tight font-bold tracking-tighter">{checkoutCopy.failed}</h1>
        <button type="button" onClick={checkout.retry} className={`${ACTION} mt-8`}>
          {checkoutCopy.retry}
        </button>
      </div>
    );
  }

  if (!bag) {
    return (
      <p role="status" className="mx-auto min-h-[60svh] max-w-xl px-4 pt-10 text-muted">
        {checkoutCopy.loading}
      </p>
    );
  }

  return (
    <div className="min-h-[calc(100svh-var(--header-height))] overflow-x-clip">
      <div
        key={step}
        className={`checkout-step mx-auto max-w-xl px-4 pt-6 pb-8 md:pt-12 md:pb-20 ${checkout.isBack ? "checkout-step-back" : ""}`}
      >
        <h1 className="pb-5 text-5xl leading-none font-bold tracking-tighter md:text-7xl">
          {TITLES[step]}
        </h1>
        {step === "delivery" ? (
          <DeliveryForm
            delivery={checkout.delivery}
            missing={checkout.missing}
            total={bag.total}
            onType={checkout.type}
            onSubmit={checkout.review}
          />
        ) : null}
        {step === "review" ? (
          <OrderReview
            bag={bag}
            delivery={checkout.delivery}
            orderLink={checkout.orderLink}
            onEdit={checkout.edit}
            onSend={checkout.markSent}
          />
        ) : null}
        {step === "sent" && checkout.orderLink ? (
          <div className="space-y-3">
            <p className="pb-5 text-xl leading-snug tracking-tight">{checkoutCopy.sent}</p>
            <a
              href={checkout.orderLink}
              target="_blank"
              rel="noopener noreferrer"
              className={ACTION}
            >
              {checkoutCopy.openAgain}
            </a>
            <button
              type="button"
              onClick={checkout.clear}
              className="flex h-14 w-full cursor-pointer items-center justify-center border border-foreground text-lg font-semibold tracking-tight transition-colors hover:border-accent hover:text-accent"
            >
              {checkoutCopy.finish}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
