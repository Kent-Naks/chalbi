"use client";

import { useEffect, useRef, useState } from "react";
import Crossfade from "./Crossfade";
import Reveal from "./Reveal";

const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
);
const Checks = ({ items }: { items: string[] }) => (
  <ul className="ck">{items.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
);

function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { const id = requestAnimationFrame(() => setSeen(true)); return () => cancelAnimationFrame(id); }
    const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setSeen(true); o.disconnect(); } }, { threshold: 0.35 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, seen] as const;
}

const MSGS: { me: boolean; t: string }[] = [
  { me: true, t: "Hello, is a double room free from the 14th?" },
  { me: false, t: "Yes. A double room is KES 2,000 a night." },
  { me: true, t: "Can you arrange a transfer from North Horr?" },
  { me: false, t: "We offer transfers. Send your arrival time and we will plan it." },
];

function Chat() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const ids = MSGS.map((_, i) => window.setTimeout(() => setShown(i + 1), 500 + i * 1300));
    return () => ids.forEach(clearTimeout);
  }, [seen]);
  return (
    <div className="chat" ref={ref}>
      <header><span className="av" aria-hidden="true">C</span><div><b>Chalbi Safari Resort</b><small>Kalacha · host</small></div></header>
      <div className="msgs">
        {MSGS.map((m, i) => <p key={i} className={`bub ${m.me ? "me" : "host"} ${i < shown ? "show" : ""}`}>{m.t}</p>)}
      </div>
      <p className="px-[18px] pb-3.5 text-xs text-muted">Sample conversation.</p>
    </div>
  );
}

function PayCard() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [paid, setPaid] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const id = window.setTimeout(() => setPaid(true), 2200);
    return () => clearTimeout(id);
  }, [seen]);
  return (
    <div className={`paycard ${paid ? "paid" : ""}`} ref={ref}>
      <h3>Chalbi Safari Resort</h3>
      <div className="prow"><span>Double room, 3 nights</span><span>KES 6,000</span></div>
      <div className="stk">
        <span className="spinner" aria-hidden="true" />
        <span className="tick" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg></span>
        <span>{paid ? "Payment received. Thank you." : "Waiting for payment…"}</span>
      </div>
      <div className="give">
        <div className="prow tot"><span>Total</span><span>KES 6,000</span></div>
        <p className="text-sm text-deep mt-3 font-medium">KES 1,200 (20%) of this booking supports maternal health in Marsabit.</p>
        <div className="bar"><i /></div>
      </div>
      <p className="text-xs text-muted">Sample booking. No money moves.</p>
    </div>
  );
}

export default function FeatureScenes() {
  return (
    <div id="how">
      <section className="feat">
        <Reveal dir="left">
          <p className="eyebrow">See before you book</p>
          <h2>Every listing shows the real rooms.</h2>
          <p className="t">Hosts must upload the exterior and a bedroom before a stay goes live, so you know exactly what you are getting.</p>
          <Checks items={["Exterior and bedroom photos on every listing", "Rooms, beds and rates written by the host", "Checked by our agents before it appears"]} />
        </Reveal>
        <div className="vis collage">
          <Reveal dir="left" delay={100} className="pic a"><div className="fl"><Crossfade images={["/images/lake-sunset.jpg", "/images/wooden-boat.jpg"]} alt="Lake Turkana" sizes="40vw" /></div></Reveal>
          <Reveal dir="right" delay={300} className="pic b"><div className="fl d2"><Crossfade images={["/images/safari-tent-red.jpg", "/images/safari-camp-tents.jpg"]} alt="Tents" sizes="30vw" /></div></Reveal>
          <Reveal dir="up" delay={500} className="pic c"><div className="fl d3"><Crossfade images={["/images/safari-lounge.jpg", "/images/safari-dining.jpg"]} alt="Dining room" sizes="30vw" /></div></Reveal>
        </div>
      </section>

      <section className="feat flip">
        <Reveal dir="right">
          <p className="eyebrow">Ask the host</p>
          <h2>Message them before you pay.</h2>
          <p className="t">Ask about opening dates, transfers or meals. Every stay has its own conversation with the host.</p>
          <Checks items={["Replies kept in one place", "Group and conference rates on request"]} />
        </Reveal>
        <Reveal dir="left" className="vis"><Chat /></Reveal>
      </section>

      <section className="feat">
        <Reveal dir="left">
          <p className="eyebrow">Pay with M-Pesa or card</p>
          <h2>One tap, and your stay gives back.</h2>
          <p className="t">Pay with M-Pesa or a card. Twenty percent of every booking goes straight to maternal waiting shelters and fistula surgeries.</p>
          <Checks items={["Prices shown in your own currency", "An invoice you can save as a PDF"]} />
        </Reveal>
        <Reveal dir="right" className="vis"><PayCard /></Reveal>
      </section>
    </div>
  );
}
