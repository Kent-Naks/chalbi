"use client";

import { useFavorites } from "../lib/favorites";

export default function FavoriteButton({ id, name, variant = "overlay" }: { id: number; name: string; variant?: "overlay" | "inline" }) {
  const { has, toggle } = useFavorites();
  const saved = has(id);
  const label = saved ? `Remove ${name} from saved stays` : `Save ${name} to saved stays`;

  if (variant === "inline") {
    return (
      <button type="button" onClick={() => toggle(id)} aria-pressed={saved} aria-label={label} className="inline-flex items-center gap-2 text-sm font-semibold underline px-3 py-2 rounded-lg hover:bg-gray-100">
        <svg width="18" height="18" viewBox="0 0 24 24" className={saved ? "text-[#ff385c]" : "text-gray-900"}><use href={saved ? "#i-heart-fill" : "#i-heart"} /></svg>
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
      <svg width="20" height="20" viewBox="0 0 24 24" className={saved ? "text-[#ff385c]" : "text-white"}><use href={saved ? "#i-heart-fill" : "#i-heart"} /></svg>
    </button>
  );
}
