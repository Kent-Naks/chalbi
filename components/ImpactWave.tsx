"use client";

import { useMoney } from "./Money";

// "KES 3,000 (20%) of this booking supports maternal health." Each letter bobs in a slow wave.
// Light letters on the deep colour, with the amount in warm gold, so it reads on every palette.
export default function ImpactWave({ kes, tail = "of this booking supports maternal health." }: { kes: number; tail?: string }) {
  const money = useMoney();
  const amount = `${money(kes)} (20%)`;
  // Letters wave one by one, but each word stays whole so lines only break between words.
  let n = 0;
  const words = (text: string, cls: string) =>
    text.split(" ").filter(Boolean).map((w, wi) => (
      <span key={`${cls}-${wi}`} className="inline-block whitespace-nowrap mr-[.3em]">
        {Array.from(w).map((ch, i) => (
          <span key={i} className={`wave-l ${cls}`} style={{ ["--i" as string]: n++ }} aria-hidden="true">{ch}</span>
        ))}
      </span>
    ));
  return (
    <p className="impact-wave" aria-label={`${amount} ${tail}`} suppressHydrationWarning>
      <svg width="22" height="22" viewBox="0 0 24 24" className="shrink-0 text-[#ffd27a]" aria-hidden="true"><use href="#i-heart" /></svg>
      <span className="wave-text" suppressHydrationWarning>
        {words(amount, "amt")}
        {words(tail, "")}
      </span>
    </p>
  );
}
