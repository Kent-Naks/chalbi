"use client";

import { useSyncExternalStore } from "react";
import { PERUSD } from "./currency";

// Small browser-storage backed stores. The server snapshot is always the default, so
// server and first client render match; the saved choice is applied right after hydration.
function makeStore(key: string, fallback: string, valid?: (v: string) => boolean) {
  const listeners = new Set<() => void>();
  const read = () => {
    try {
      const v = localStorage.getItem(key);
      return v && (!valid || valid(v)) ? v : fallback;
    } catch {
      return fallback;
    }
  };
  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => { if (e.key === key) cb(); };
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
  };
  const set = (v: string | null) => {
    try {
      if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, v);
    } catch { /* storage unavailable: choice lasts for this page only */ }
    listeners.forEach((l) => l());
  };
  return { read, subscribe, set, fallback };
}

const currencyStore = makeStore("chalbi.currency", "KES", (v) => v in PERUSD);
export function useCurrency(): [string, (c: string) => void] {
  const c = useSyncExternalStore(currencyStore.subscribe, currencyStore.read, () => currencyStore.fallback);
  return [c, currencyStore.set];
}

const userStore = makeStore("chalbi.user", "");
export type User = { name: string; email: string };
export function useUser(): [User | null, (u: User | null) => void] {
  const raw = useSyncExternalStore(userStore.subscribe, userStore.read, () => "");
  let u: User | null = null;
  try { u = raw ? (JSON.parse(raw) as User) : null; } catch { u = null; }
  return [u, (next) => userStore.set(next ? JSON.stringify(next) : null)];
}

/** False while the page is being server-rendered and hydrated, true once browser-only values (saved currency, account) are safe to use. */
export function useHydrated(): boolean {
  return useSyncExternalStore(() => () => {}, () => true, () => false);
}
