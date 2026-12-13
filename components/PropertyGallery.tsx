"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const ROLE = (d: number) => (d === 0 ? "c" : d === -1 ? "l" : d === 1 ? "r" : d < 0 ? "hl" : "hr");

/**
 * Three photos at a time: the big one in the middle, a smaller one on each side. The row moves
 * along in order, one photo at a time. Below it, the photo categories let guests jump to a room.
 */
export default function PropertyGallery({ images, name, categories }: { images: string[]; name: string; categories: string[] }) {
  const N = images.length;
  const half = Math.floor(N / 2);
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const hover = useRef(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => setCur(((n % N) + N) % N), [N]);

  // Move on every few seconds, unless the visitor is looking, the tab is hidden, or the viewer is open.
  useEffect(() => {
    if (N < 3 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!hover.current && !document.hidden && open === null) setCur((c) => (c + 1) % N);
    }, 5200);
    return () => clearInterval(t);
  }, [N, open]);

  const step = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + N) % N)), [N]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, step]);

  const cats = [...new Set(categories)];

  return (
    <>
      <div
        className="relative"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${name} photos`}
        onPointerEnter={() => { hover.current = true; }}
        onPointerLeave={() => { hover.current = false; }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; hover.current = true; }}
        onTouchEnd={(e) => {
          hover.current = false;
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <div className="trio-stage relative overflow-hidden">
          {images.map((src, i) => {
            const d = ((i - cur + N + half) % N) - half;
            const pos = ROLE(d);
            return (
              <button
                key={src + i}
                type="button"
                data-pos={pos}
                tabIndex={pos === "c" ? 0 : -1}
                aria-current={pos === "c"}
                aria-label={`${categories[i]}, photo ${i + 1} of ${N}${pos === "c" ? ". Open full screen" : ""}`}
                onClick={() => (pos === "c" ? setOpen(i) : pos === "l" ? go(cur - 1) : pos === "r" ? go(cur + 1) : undefined)}
                className="trio-slide absolute overflow-hidden bg-soft cursor-pointer"
              >
                <Image src={src} alt={`${name}, ${categories[i]}`} fill priority={i < 3} sizes="(min-width: 1024px) 700px, 90vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
              </button>
            );
          })}
        </div>

        <button type="button" aria-label="Previous photo" onClick={() => go(cur - 1)} className="trio-nav trio-nav-l absolute top-1/2 -translate-y-1/2 z-[6] w-11 h-11 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-deep hover:bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-chev-left" /></svg>
        </button>
        <button type="button" aria-label="Next photo" onClick={() => go(cur + 1)} className="trio-nav trio-nav-r absolute top-1/2 -translate-y-1/2 z-[6] w-11 h-11 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-deep hover:bg-white">
          <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-chev-right" /></svg>
        </button>
        <button type="button" onClick={() => setOpen(cur)} className="trio-all absolute z-[7] inline-flex items-center gap-2 bg-white border border-deep text-deep rounded-lg px-4 py-2 text-sm font-semibold shadow-sm hover:bg-soft">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.2" /></svg>
          Show all {N} photos
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-2 pt-4" role="group" aria-label="Photo categories">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => go(categories.indexOf(c))}
            aria-pressed={categories[cur] === c}
            className={`flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition ${categories[cur] === c ? "bg-deep border-deep text-white" : "bg-white border-line text-ink hover:border-brand"}`}
          >
            {c}<span className={`text-xs ${categories[cur] === c ? "text-white/75" : "text-muted"}`}>{categories.filter((x) => x === c).length}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${name} photos`} className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
          <div className="flex items-center justify-between px-6 h-16 text-white">
            <button type="button" onClick={() => setOpen(null)} className="text-sm font-semibold px-3 py-2 rounded-lg hover:bg-white/10">✕ Close</button>
            <span className="text-sm">{open + 1} / {N} · {categories[open]}</span>
            <span className="w-20" />
          </div>
          <div className="relative flex-1 mx-4 md:mx-20 mb-4">
            <Image src={images[open]} alt={`${name}, ${categories[open]}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-chev-left" /></svg></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-chev-right" /></svg></button>
        </div>
      )}
    </>
  );
}
