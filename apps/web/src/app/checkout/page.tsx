import type { Metadata } from "next";
import { Checkout } from "@/features/checkout";
import { priceBag } from "../bag-actions";
import { pageCopy } from "../copy";

export const metadata: Metadata = {
  title: pageCopy.checkoutTitle,
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <main id="main" className="relative z-10 flex-1 bg-background">
      <Checkout priceBag={priceBag} />
    </main>
  );
}
