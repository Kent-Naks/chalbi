"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Saved stays live in this browser (localStorage) until accounts exist.
const KEY = "chalbi-favorites";
const listeners = new Set<() => void>();
let memory = "[]";
let storageBroken = false;

function read(): string {
  if (storageBroken) return memory;
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    storageBroken = true;
    return memory;
  }
}

function write(ids: number[]) {
  const raw = JSON.stringify(ids);
  memory = raw;
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    storageBroken = true;
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function parse(raw: string): number[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((n): n is number => Number.isInteger(n)) : [];
  } catch {
    return [];
  }
}

const subscribeNoop = () => () => {};

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  // False while the server HTML is being hydrated, so pages can avoid flashing an empty state.
  const ready = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const ids = useMemo(() => parse(raw), [raw]);
  const toggle = useCallback((id: number) => {
    const current = parse(read());
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { ids, ready, has: (id: number) => ids.includes(id), toggle };
}
