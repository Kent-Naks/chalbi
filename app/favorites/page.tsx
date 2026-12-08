"use client";

import Link from "next/link";
import PropertyCard from "../../components/PropertyCard";
import { PROPERTIES } from "../../lib/data";
import { useFavorites } from "../../lib/favorites";

export default function FavoritesPage() {
  const { ids, ready } = useFavorites();
  const saved = PROPERTIES.filter((p) => ids.includes(p.id));

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span><span className="text-gray-900">Saved stays</span>
      </nav>
      <h1 className="text-[28px] font-semibold tracking-tight">Saved stays</h1>
      <p className="text-sm text-gray-500 mt-1 mb-8">Saved on this device. Sign-in will sync them across devices later.</p>

      {!ready ? (
        <div className="h-40" aria-hidden />
      ) : saved.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-2xl py-16 text-center">
          <svg width="36" height="36" viewBox="0 0 24 24" className="mx-auto text-gray-400"><use href="#i-heart"/></svg>
          <p className="font-semibold mt-3">No saved stays yet</p>
          <p className="text-sm text-gray-500 mt-1">Tap the heart on any stay to keep it here.</p>
          <Link href="/list" className="inline-block mt-5 bg-gray-900 text-white rounded-lg px-5 py-3 text-sm font-semibold">Browse stays</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">
          {saved.map((p) => <PropertyCard key={p.id} prop={p} />)}
        </div>
      )}
    </div>
  );
}
