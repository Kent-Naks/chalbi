"use client";

import { useFavorites } from "../lib/favorites";

export default function FavoriteButton({ id, name, variant = "overlay" }: { id: number; name: string; variant?: "overlay" | "inline" }) {
  const { has, toggle } = useFavorites();
  const saved = has(id);
  const label = saved ? `Remove ${name} from saved stays` : `Save ${name} to saved stays`;

  if (variant === "inline") {
    return (
      <button type="button" onClick={() => toggle(id)} aria-pressed={saved} aria-label={label} className="inline-flex items-center gap-2 text-sm font-semibold underline px-3 py-2 rounded-lg hover:bg-soft">
        <svg width="18" height="18" viewBox="0 0 24 24" className={saved ? "text-accent" : "text-ink"}><use href={saved ? "#i-bookmark-fill" : "#i-bookmark"} /></svg>
        {saved ? "Saved" : "Save"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={saved}
      aria-label={label}
      className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" className={saved ? "text-[#ffb27a]" : "text-white"}><use href={saved ? "#i-bookmark-fill" : "#i-bookmark"} /></svg>
    </button>
  );
}
