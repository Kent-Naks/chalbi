"use client";

import Link from "next/link";
import PropertyCard from "../../components/PropertyCard";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { PROPERTIES, SUB_COUNTIES, SUB_COUNTY_COUNTS, SUB_COUNTY_META, TOTAL_PROPERTIES, TYPE_FILTERS, getLocation, type Property } from "../../lib/data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmt(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return m && d ? `${d} ${MONTHS[m - 1]}` : "";
}

export default function ListClient() {
  const params = useSearchParams();
  const subParam = params.get("sub");
  const typeParam = params.get("type");
  const location = getLocation(params.get("loc"));
  const sub = SUB_COUNTIES.find((s) => s === subParam) ?? location?.subCounty ?? null;
  const guests = Number(params.get("guests")) || 0;
  const checkIn = params.get("in") ?? "";
  const checkOut = params.get("out") ?? "";
  const keep = new URLSearchParams();
  if (checkIn) keep.set("in", checkIn);
  if (checkOut) keep.set("out", checkOut);
  if (guests) keep.set("guests", String(guests));
  const detailQs = keep.toString() ? `?${keep.toString()}` : "";
  const typeFilter = TYPE_FILTERS.find((t) => t.value === typeParam) ?? null;
  const matchesType = (p: Property, t: string | undefined) => !t || (t === "family" ? p.family : p.kind === t);
  const inScope = (p: Property) => (!sub || p.subCounty === sub) && (!location || p.location === location.slug);
  const scoped = PROPERTIES.filter(inScope);

  // Chips link to the same view with a different type, keeping every other search choice.
  const chipHref = (value?: string) => {
    const q = new URLSearchParams(params.toString());
    if (value) q.set("type", value); else q.delete("type");
    const str = q.toString();
    return str ? `/list?${str}` : "/list";
  };

  // Price and rating boxes start unticked so every category shows its listings.
  const [filterMid, setFilterMid] = useState(false);
  const [filterUnder, setFilterUnder] = useState(false);
  const [filterOver, setFilterOver] = useState(false);
  const [rating47, setRating47] = useState(false);
  const [rating45, setRating45] = useState(false);

  const anyPriceFilter = filterUnder || filterMid || filterOver;
  // Ticked rating boxes combine like the price boxes: the lowest ticked
  // threshold applies. Nothing ticked means no rating filter.
  const minRating = rating45 ? 4.5 : rating47 ? 4.7 : 0;

  const filteredProperties = PROPERTIES.filter(p => {
    if (!inScope(p)) return false;
    // Sleeps roughly two guests per bed.
    if (guests && p.beds * 2 < guests) return false;
    if (!matchesType(p, typeFilter?.value)) return false;
    const priceOk =
      !anyPriceFilter ||
      (p.priceCategory === "mid" && filterMid) ||
      (p.priceCategory === "under4000" && filterUnder) ||
      (p.priceCategory === "over8000" && filterOver);
    return priceOk && p.rating >= minRating;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-6">
      
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-2 text-[13px] text-gray-500 mb-6">
        <Link href="/" className="hover:underline">Chalbi</Link>
        <span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link>
        {sub && (<><span>/</span>{location ? <Link href={`/marsabit/${SUB_COUNTY_META[sub].slug}`} className="hover:underline">{sub}</Link> : <span className="text-gray-900">{sub}</span>}</>)}
        {location && (<><span>/</span><span className="text-gray-900">{location.name}</span></>)}
        {!sub && <><span>/</span><span className="text-gray-900">All stays</span></>}
      </nav>

      <div className="mb-6">
        <h1 className="text-[26px] font-semibold tracking-tight text-gray-900">
          {location
            ? `${location.count} ${location.count === 1 ? "property" : "properties"} in ${location.name}`
            : sub
              ? `${SUB_COUNTY_COUNTS[sub]} properties in ${sub}`
              : `${TOTAL_PROPERTIES} properties in Marsabit County`}
        </h1>
        {location?.region && <p className="text-sm text-gray-500 mt-1">{location.region}, {location.subCounty}</p>}
        <p className="text-sm text-gray-500 mt-1">Prices per night{typeFilter ? ` · ${typeFilter.name}` : ""}{checkIn ? ` · ${fmt(checkIn)}${checkOut ? ` – ${fmt(checkOut)}` : ""}` : ""}{guests ? ` · ${guests} guest${guests === 1 ? "" : "s"}` : ""} · Showing {filteredProperties.length} {filteredProperties.length === 1 ? "listing" : "listings"}</p>
        {checkIn && <p className="text-xs text-gray-400 mt-1">Dates are carried through for now. Live availability arrives with bookings.</p>}
      </div>

      {/* Type filters: only the types that exist in this location */}
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Property type">
        <Link href={chipHref()} aria-current={!typeFilter ? "true" : undefined} className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${!typeFilter ? "bg-gray-900 text-white border-gray-900" : "border-gray-300 hover:border-gray-900"}`}>
          All <span className="opacity-70 font-normal">{scoped.length}</span>
        </Link>
        {TYPE_FILTERS.map((t) => {
          const n = scoped.filter((p) => matchesType(p, t.value)).length;
          if (n === 0) return null;
          const on = typeFilter?.value === t.value;
          return (
            <Link key={t.value} href={chipHref(t.value)} aria-current={on ? "true" : undefined} className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${on ? "bg-gray-900 text-white border-gray-900" : "border-gray-300 hover:border-gray-900"}`}>
              {t.name} <span className="opacity-70 font-normal">{n}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 items-start">
        
        {/* Filters */}
        <div className="border border-gray-200 rounded-2xl p-5 bg-white sticky top-32">
          <div className="border-b border-gray-200 pb-5 mb-5">
            <h4 className="font-semibold text-sm mb-3">Price per night</h4>
            <label className="flex items-center gap-3 py-1.5 text-sm cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-[#ff385c]" checked={filterUnder} onChange={(e) => setFilterUnder(e.target.checked)} />
              <span>Under KES 4,000</span>
            </label>
            <label className="flex items-center gap-3 py-1.5 text-sm cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-[#ff385c]" checked={filterMid} onChange={(e) => setFilterMid(e.target.checked)} />
              <span>KES 4,000 – 8,000</span>
            </label>
            <label className="flex items-center gap-3 py-1.5 text-sm cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-[#ff385c]" checked={filterOver} onChange={(e) => setFilterOver(e.target.checked)} />
              <span>KES 8,000 +</span>
            </label>
          </div>
          
          <div className="border-b border-gray-200 pb-5 mb-5">
            <h4 className="font-semibold text-sm mb-3">Rating</h4>
            <label className="flex items-center gap-3 py-1.5 text-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-[#ff385c]" checked={rating47} onChange={(e) => setRating47(e.target.checked)} /> <span>4.7 and above</span></label>
            <label className="flex items-center gap-3 py-1.5 text-sm cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-[#ff385c]" checked={rating45} onChange={(e) => setRating45(e.target.checked)} /> <span>4.5 and above</span></label>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-8">
          {filteredProperties.map((prop) => (
            <PropertyCard key={prop.id} prop={prop} qs={detailQs} />
          ))}
          
          {filteredProperties.length === 0 && (
            <div className="col-span-2 text-center py-20 text-gray-500">
              No properties match your selected filters.{" "}
              <Link href="/list" className="underline text-gray-900">Clear all</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}