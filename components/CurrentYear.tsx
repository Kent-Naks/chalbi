"use client";

import { useSyncExternalStore } from "react";

// Prerendered HTML uses the build-time year; the browser swaps in the real
// current year after load. Reading the date only on the client keeps
// Cache Components happy.
const FALLBACK_YEAR = 2026;
const subscribe = () => () => {};

export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => FALLBACK_YEAR);
  return <>{year}</>;
}
