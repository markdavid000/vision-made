export type Kobo = number & { readonly __brand: "Kobo" };

const KOBO_PER_NAIRA = 100;

const WHOLE = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 0,
});

const WITH_KOBO = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 2,
});

export function kobo(amount: number): Kobo {
  if (!Number.isSafeInteger(amount) || amount < 0) {
    throw new RangeError(`A price must be a whole, non-negative number of kobo, got ${amount}`);
  }
  return amount as Kobo;
}

export function naira(amount: number): Kobo {
  return kobo(amount * KOBO_PER_NAIRA);
}

export function formatPrice(price: Kobo): string {
  const amount = price / KOBO_PER_NAIRA;
  return price % KOBO_PER_NAIRA === 0 ? WHOLE.format(amount) : WITH_KOBO.format(amount);
}
