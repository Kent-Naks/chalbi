"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A block of photos that fade into one another. Each block keeps its own clock, so
 * several of them on one page never change in lockstep. Pauses off screen and in hidden tabs.
 */
export default function Crossfade({
  images, alt = "", hold = 8000, steady = false, sequential = false, sizes = "100vw", priority = false, className = "", onIndex,
}: {
  images: string[]; alt?: string; hold?: number; steady?: boolean; sequential?: boolean; sizes?: string; priority?: boolean; className?: string; onIndex?: (i: number) => void;
}) {
  const [cur, setCur] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const curRef = useRef(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { rootMargin: "120px" });
    if (root.current) io.observe(root.current);
    let t: ReturnType<typeof setTimeout>;
    const plan = (first: boolean) => {
      const wait = first ? 300 + Math.random() * hold * 0.9 : steady ? hold : hold * (0.7 + Math.random() * 0.9);
      t = setTimeout(() => {
        if (visible.current && !document.hidden) {
          let n = curRef.current;
          if (sequential) n = (n + 1) % images.length;
          else while (n === curRef.current) n = Math.floor(Math.random() * images.length);
          curRef.current = n;
          setCur(n);
          onIndex?.(n);
        }
        plan(false);
      }, wait);
    };
    plan(true);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [images.length, hold, steady, sequential, onIndex]);

  return (
    <div ref={root} className={`xfade absolute inset-0 ${className}`} aria-hidden={alt === "" ? true : undefined}>
      {images.map((src, i) => (
        <Image key={src} src={src} alt={i === 0 ? alt : ""} fill sizes={sizes} priority={priority && i === 0} className={`object-cover ${i === cur ? "on" : ""}`} />
      ))}
    </div>
  );
}
