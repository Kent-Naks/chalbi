"use client";

import { formatMoney } from "../lib/currency";
import { useCurrency } from "../lib/prefs";

/** A price in KES shown in the visitor's chosen currency. Booking is always charged in KES. */
export default function Money({ kes }: { kes: number }) {
  const [cur] = useCurrency();
  return <span suppressHydrationWarning>{formatMoney(kes, cur)}</span>;
}

export function useMoney() {
  const [cur] = useCurrency();
  return (kes: number) => formatMoney(kes, cur);
}
