"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Counter from "./Counter";
import Reveal from "./Reveal";

// The dark "small act of care" panel: counters and the 80/20 bar fill when it scrolls into view.
export default function ImpactBlock({ stays, subs, cta = true, eyebrow = "Our Impact", title = "Every booking is a small act of care.", body }: {
  stays: number; subs: number; cta?: boolean; eyebrow?: string; title?: string; body?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { const id = requestAnimationFrame(() => setGo(true)); return () => cancelAnimationFrame(id); }
    const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setGo(true); o.disconnect(); } }, { threshold: 0.35 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <section ref={ref} className="impactb" id="impact">
      <Reveal dir="left">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{body ?? "Twenty percent of every booking pays for safe births and obstetric fistula surgeries across the county. The rest goes to your host and to keeping Chalbi running."}</p>
        {cta && <p className="mt-5"><Link href="/impact" className="pbtn on-dark">See where it goes</Link></p>}
      </Reveal>
      <Reveal dir="right" className="stats">
        <div className="stat"><b><Counter to={stays} /></b><span>stays listed</span></div>
        <div className="stat"><b><Counter to={subs} /></b><span>sub-counties</span></div>
        <div className="stat"><b><Counter to={20} />%</b><span>to maternal care</span></div>
      </Reveal>
      <div className={`split ${go ? "go" : ""}`} aria-hidden="true"><i /><i /></div>
      <div className="legend"><span>80% your host and running Chalbi</span><span>20% maternal waiting shelters and fistula surgeries</span></div>
    </section>
  );
}
