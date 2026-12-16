import Image from "next/image";
import type { PricedBag } from "@/lib/bag";
import { checkoutCopy } from "../copy";
import type { Delivery } from "../types";
import { ACTION, ActionBar } from "./action-bar";

interface OrderReviewProps {
  bag: PricedBag;
  delivery: Delivery;
  orderLink: string | null;
  onEdit: () => void;
  onSend: () => void;
}

export function OrderReview({ bag, delivery, orderLink, onEdit, onSend }: OrderReviewProps) {
  return (
    <>
      <ul className="border-t">
        {bag.lines.map((line) => (
          <li key={`${line.slug} ${line.size}`} className="flex gap-4 border-b py-3">
            <span className="relative block h-24 w-18 shrink-0 overflow-hidden bg-tone">
              <Image
                src={line.photo}
                alt=""
                fill
                sizes="6rem"
                className="object-cover mix-blend-multiply"
              />
            </span>
            <span className="flex-1">
              <span className="block text-lg leading-tight font-medium tracking-tight">
                {line.name}
              </span>
              <span className="mt-1 block text-muted">
                {checkoutCopy.line(line.quantity, line.size)}
              </span>
            </span>
            <span className="max-w-28 text-right font-medium">
              {line.isAvailable ? line.price : checkoutCopy.soldOut}
            </span>
          </li>
        ))}
      </ul>
      <section className="flex items-start justify-between gap-4 border-b py-4">
        <div className="min-w-0 wrap-anywhere">
          <h2 className="text-muted">{checkoutCopy.deliverTo}</h2>
          <p className="mt-1 text-lg leading-snug font-medium tracking-tight">{delivery.name}</p>
          <p>{delivery.phone}</p>
          <p>{delivery.address}</p>
          <p>{checkoutCopy.place(delivery.city, delivery.country)}</p>
          {delivery.note ? <p className="mt-2 text-muted">{delivery.note}</p> : null}
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="h-11 shrink-0 cursor-pointer font-semibold text-accent"
        >
          {checkoutCopy.edit}
        </button>
      </section>
      <p className="py-4 text-muted">{checkoutCopy.sendNote}</p>
      <ActionBar total={bag.total} message={null}>
        {orderLink ? (
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onSend}
            className={ACTION}
          >
            {checkoutCopy.send}
          </a>
        ) : (
          <button type="button" disabled className={ACTION}>
            {checkoutCopy.send}
          </button>
        )}
      </ActionBar>
    </>
  );
}
