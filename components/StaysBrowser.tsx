"use client";

import { useState } from "react";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";
import { PROPERTIES, SUB_COUNTIES } from "../lib/data";

const TYPES = ["All", ...Array.from(new Set(PROPERTIES.map((p) => p.type)))];

// The full list of stays with sub-county and type chips.
export default function StaysBrowser({ initialSub = "All" }: { initialSub?: string }) {
  const [sub, setSub] = useState(initialSub);
  const [type, setType] = useState("All");
  const list = PROPERTIES.filter((p) => (sub === "All" || p.subCounty === sub) && (type === "All" || p.type === type));
  return (
    <>
      <div className="mt-7 grid gap-3">
        <div className="chips" role="group" aria-label="Sub-county">
          {["All", ...SUB_COUNTIES].map((k) => <button key={k} type="button" className="fc" aria-pressed={sub === k} onClick={() => setSub(k)}>{k === "All" ? "All places" : k}</button>)}
        </div>
        <div className="chips" role="group" aria-label="Type">
          {TYPES.map((k) => <button key={k} type="button" className="fc" aria-pressed={type === k} onClick={() => setType(k)}>{k === "All" ? "Any type" : k}</button>)}
        </div>
      </div>
      <p className="text-muted font-medium mt-4 mb-5" aria-live="polite">{list.length} {list.length === 1 ? "stay" : "stays"}</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
        {list.map((p, i) => <Reveal key={p.id} as="li" dir="up" delay={(i % 4) * 80}><PropertyCard prop={p} /></Reveal>)}
        {list.length === 0 && <li className="text-muted">No stays match that yet.</li>}
      </ul>
    </>
  );
}
