"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function PropertyGallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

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

  const [first, ...rest] = images;

  return (
    <>
      <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[260px] md:h-[420px]">
        <button type="button" onClick={() => setOpen(0)} className="relative md:col-span-2 md:row-span-2 bg-gray-200" aria-label="Open photo 1">
          <Image src={first} alt={`${name}, photo 1`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover hover:brightness-95 transition" />
        </button>
        {rest.slice(0, 4).map((src, i) => (
          <button key={src + i} type="button" onClick={() => setOpen(i + 1)} className="relative hidden md:block bg-gray-200" aria-label={`Open photo ${i + 2}`}>
            <Image src={src} alt={`${name}, photo ${i + 2}`} fill sizes="25vw" className="object-cover hover:brightness-95 transition" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="absolute bottom-4 right-4 bg-white border border-gray-900 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm hover:bg-gray-50"
        >
          Show all {images.length} photos
        </button>
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={`${name} photos`} className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
          <div className="flex items-center justify-between px-6 h-16 text-white">
            <button type="button" onClick={() => setOpen(null)} className="text-sm font-semibold px-3 py-2 rounded-lg hover:bg-white/10">✕ Close</button>
            <span className="text-sm">{open + 1} / {images.length}</span>
            <span className="w-20" />
          </div>
          <div className="relative flex-1 mx-4 md:mx-20 mb-4">
            <Image src={images[open]} alt={`${name}, photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-chev-left"/></svg></button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-chev-right"/></svg></button>
        </div>
      )}
    </>
  );
}
