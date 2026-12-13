"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Dir = "up" | "left" | "right" | "zoom";

// One shared observer: elements slide in the first time they scroll into view (see html.anim [data-rv] in globals.css).
let io: IntersectionObserver | null = null;
function observer() {
  if (!io && typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver(
      (entries, o) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
  }
  return io;
}

export default function Reveal({ dir = "up", delay = 0, as: Tag = "div", className, style, children }: {
  dir?: Dir; delay?: number; as?: "div" | "p" | "li" | "section" | "span" | "h1" | "h2"; className?: string; style?: CSSProperties; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = observer();
    if (!o || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("in"); return; }
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  const T = Tag as "div";
  return <T ref={ref as React.RefObject<HTMLDivElement>} data-rv={dir} className={className} style={{ ...style, ["--d" as string]: `${delay}ms` }}>{children}</T>;
}
