"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, PROPERTIES, SUB_COUNTIES, SUB_COUNTY_COUNTS, TOTAL_PROPERTIES, type PropertyType } from "../../lib/data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmt(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return m && d ? `${d} ${MONTHS[m - 1]}` : "";
}

export default function ListClient() {
  const params = useSearchParams();
  const subParam = params.get("sub");
  const typeParam = params.get("type");
  const sub = SUB_COUNTIES.find((s) => s === subParam) ?? null;
  const guests = Number(params.get("guests")) || 0;
  const checkIn = params.get("in") ?? "";
  const checkOut = params.get("out") ?? "";
  const keep = new URLSearchParams();
  if (checkIn) keep.set("in", checkIn);
  if (checkOut) keep.set("out", checkOut);
  if (guests) keep.set("guests", String(guests));
  const detailQs = keep.toString() ? `?${keep.toString()}` : "";
  const typeCat = CATEGORIES.find((c) => c.kind === "type" && c.value === typeParam) ?? null;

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
    if (sub && p.subCounty !== sub) return false;
    // Sleeps roughly two guests per bed.
    if (guests && p.beds * 2 < guests) return false;
    if (typeCat && !p.types.includes(typeCat.value as PropertyType)) return false;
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
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-6">
        <Link href="/" className="hover:underline">Chalbi</Link>
        <span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link>
        <span>/</span>
        <span className="text-gray-900">{sub ?? "All stays"}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-[26px] font-semibold tracking-tight text-gray-900">{sub ? `${SUB_COUNTY_COUNTS[sub]} properties in ${sub}` : `${TOTAL_PROPERTIES} properties in Marsabit County`}</h1>
        <p className="text-sm text-gray-500 mt-1">Prices per night{typeCat ? ` · ${typeCat.name}` : ""}{checkIn ? ` · ${fmt(checkIn)}${checkOut ? ` – ${fmt(checkOut)}` : ""}` : ""}{guests ? ` · ${guests} guest${guests === 1 ? "" : "s"}` : ""} · Showing {filteredProperties.length} sample listings</p>
        {checkIn && <p className="text-xs text-gray-400 mt-1">Dates are carried through for now. Live availability arrives with bookings.</p>}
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
            <Link href={`/property/${prop.id}${detailQs}`} key={prop.id} className="group flex flex-col">
              
              {/* Carousel */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gray-200 mb-3 group-hover:shadow-md transition">
                <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar">
                  {prop.images.map((img, i) => (
                    <div key={i} className="relative w-full h-full shrink-0 snap-center">
                      <Image src={img} alt={prop.name} fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="absolute top-3 left-3 bg-white text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm z-10">Guest favorite</span>
                <div className="absolute top-3 right-3 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center text-white backdrop-blur-sm z-10">
                  <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-heart"/></svg>
                </div>
              </div>

              {/* Info */}
              <div className="flex justify-between items-baseline gap-2">
                <h3 className="font-semibold text-[15px] text-gray-900 truncate">{prop.name}</h3>
                <span className="text-[13px] flex items-center gap-1 shrink-0"><svg width="12" height="12" viewBox="0 0 24 24" className="text-gray-900"><use href="#i-star"/></svg>{prop.rating}</span>
              </div>
              <p className="text-sm text-gray-500">{prop.subCounty}, Marsabit</p>
              <p className="text-sm text-gray-500">{prop.beds} beds · {prop.baths} bath · {prop.reviews} reviews</p>
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-[11.5px] font-semibold px-2.5 py-1 rounded-full mt-2 self-start">
                <svg width="12" height="12" viewBox="0 0 24 24" className="text-[#ff385c]"><use href="#i-heart"/></svg>
                Supports maternal health
              </span>
              
              <div className="flex justify-between items-end mt-2">
                <p className="text-[15px] font-semibold text-gray-900">KES {prop.price.toLocaleString()} <span className="text-gray-500 font-normal text-sm">night</span></p>
                <span className="bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:brightness-110 transition">Book now</span>
              </div>
            </Link>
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