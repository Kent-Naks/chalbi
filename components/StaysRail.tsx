"use client";

import { useRef, useState } from "react";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";
import { PROPERTIES, SUB_COUNTIES } from "../lib/data";

// Home page rail: filter chips by sub-county and previous / next arrows.
export default function StaysRail() {
  const [f, setF] = useState<string>("All");
  const rail = useRef<HTMLUListElement>(null);
  const list = PROPERTIES.filter((p) => f === "All" || p.subCounty === f);
  const keys = ["All", ...SUB_COUNTIES];
  const count = (k: string) => (k === "All" ? PROPERTIES.length : PROPERTIES.filter((p) => p.subCounty === k).length);
  const step = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * Math.min(640, el.clientWidth * 0.85), behavior: "smooth" });
  };
  return (
    <>
      <Reveal dir="up" className="railbar">
        <div className="chips" role="group" aria-label="Filter by sub-county">
          {keys.map((k) => (
            <button key={k} type="button" className="fc" aria-pressed={f === k} onClick={() => { setF(k); rail.current?.scrollTo({ left: 0 }); }}>{k} {count(k)}</button>
          ))}
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous stays" onClick={() => step(-1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" aria-label="Next stays" onClick={() => step(1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </Reveal>
      <ul ref={rail} className="rail bleed" aria-live="polite">
        {list.map((p, i) => (
          <Reveal key={p.id} as="li" dir="right" delay={Math.min(i, 5) * 90}><PropertyCard prop={p} /></Reveal>
        ))}
      </ul>
    </>
  );
}
