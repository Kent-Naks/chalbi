"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SUB_COUNTY_COUNTS } from "../../lib/data";

const properties = [
  {
    id: 1,
    name: "Property Name 1",
    location: "Saku, Marsabit",
    price: 4500,
    priceCategory: "mid",
    rating: 4.92,
    beds: 2, baths: 1, reviews: 124,
    images: ["/images/safari-mud.jpg", "/images/safari-jeep.jpg", "/images/safari-camp-tents.jpg"]
  },
  {
    id: 2,
    name: "Property Name 2",
    location: "Saku, Marsabit",
    price: 6200,
    priceCategory: "mid",
    rating: 4.85,
    beds: 3, baths: 2, reviews: 88,
    images: ["/images/safari-tent-red.jpg", "/images/safari-dining.jpg", "/images/food-pot.jpg"]
  },
  {
    id: 3,
    name: "Property Name 3",
    location: "Saku, Marsabit",
    price: 3800,
    priceCategory: "under4000",
    rating: 4.78,
    beds: 1, baths: 1, reviews: 61,
    images: ["/images/safari-truck-dust.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg"]
  },
  {
    id: 4,
    name: "Property Name 4",
    location: "Saku, Marsabit",
    price: 9400,
    priceCategory: "over8000",
    rating: 4.95,
    beds: 2, baths: 2, reviews: 142,
    images: ["/images/safari-camp-chairs.jpg", "/images/wooden-boat.jpg", "/images/safari-roof.jpg"]
  },
  {
    id: 5,
    name: "Property Name 5",
    location: "Saku, Marsabit",
    price: 5100,
    priceCategory: "mid",
    rating: 4.62,
    beds: 2, baths: 1, reviews: 47,
    images: ["/images/coffee-sheep.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg"]
  }
];

export default function ListPage() {
  const [filterMid, setFilterMid] = useState(true);
  const [filterUnder, setFilterUnder] = useState(false);
  const [filterOver, setFilterOver] = useState(false);
  const [rating47, setRating47] = useState(true);
  const [rating45, setRating45] = useState(false);

  const anyPriceFilter = filterUnder || filterMid || filterOver;
  // Ticked rating boxes combine like the price boxes: the lowest ticked
  // threshold applies. Nothing ticked means no rating filter.
  const minRating = rating45 ? 4.5 : rating47 ? 4.7 : 0;

  const filteredProperties = properties.filter(p => {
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
        <span className="text-gray-900">Saku</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-[26px] font-semibold tracking-tight text-gray-900">{SUB_COUNTY_COUNTS.Saku} properties in Saku</h1>
        <p className="text-sm text-gray-500 mt-1">List supplied per sub-county · Prices per night · Showing {filteredProperties.length} sample listings</p>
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
            <Link href="/invoice" key={prop.id} className="group flex flex-col">
              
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
              <p className="text-sm text-gray-500">{prop.location}</p>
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
              No properties match your selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}