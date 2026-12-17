"use client";

import { useEffect, useRef } from "react";

/**
 * Anti-spam honeypot. Drop <Honeypot /> inside a form and call caughtBot(form, "name") at the top of the submit handler.
 * - A decoy text field that people never see, kept off-screen rather than display:none because simple bots skip display:none.
 * - A timestamp: a form posted within about a second of loading was not filled in by a person.
 * Real visitors never trip either check. When a bot is caught we say nothing and drop the submission.
 */
export default function Honeypot() {
  const t = useRef<HTMLInputElement>(null);
  useEffect(() => { if (t.current) t.current.value = String(Date.now()); }, []);
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
      <label>Leave this field empty
        <input type="text" name="hp_site_url" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
      <input ref={t} type="hidden" name="hp_t" defaultValue="" />
    </div>
  );
}

const TOO_FAST_MS = 1200;

/** True when the submission looks automated. It also reports the catch to the server canary log. */
export function caughtBot(form: HTMLFormElement, source: string): boolean {
  const field = form.elements.namedItem("hp_site_url") as HTMLInputElement | null;
  const stamp = Number((form.elements.namedItem("hp_t") as HTMLInputElement | null)?.value);
  const filled = !!field && field.value.trim() !== "";
  const tooFast = Number.isFinite(stamp) && stamp > 0 && Date.now() - stamp < TOO_FAST_MS;
  if (!filled && !tooFast) return false;
  try {
    const body = JSON.stringify({ source, reason: filled ? "decoy-field-filled" : "submitted-too-fast" });
    if (!navigator.sendBeacon?.("/api/canary/form", body)) void fetch("/api/canary/form", { method: "POST", body, keepalive: true });
  } catch { /* reporting is best effort */ }
  return true;
}
