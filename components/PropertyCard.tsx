import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import { kes, type Property } from "../lib/data";

export default function PropertyCard({ prop, qs = "" }: { prop: Property; qs?: string }) {
  return (
    <div className="group relative flex flex-col">
      <Link href={`/property/${prop.id}${qs}`} className="flex flex-col">
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gray-200 mb-3 group-hover:shadow-md transition">
          <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar">
            {prop.images.map((img, i) => (
              <div key={i} className="relative w-full h-full shrink-0 snap-center">
                <Image src={img} alt={prop.name} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
          <span className="absolute top-3 left-3 bg-white text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm z-10">Guest favorite</span>
        </div>

        <div className="flex justify-between items-baseline gap-2">
          <h3 className="font-semibold text-[15px] text-gray-900 truncate">{prop.name}</h3>
          <span className="text-[13px] flex items-center gap-1 shrink-0"><svg width="12" height="12" viewBox="0 0 24 24" className="text-gray-900"><use href="#i-star"/></svg>{prop.rating}</span>
        </div>
        <p className="text-sm text-gray-500">{prop.type} · {prop.locationName}, {prop.subCounty}</p>
        <p className="text-sm text-gray-500">{prop.beds} beds · {prop.baths} bath · {prop.reviews} reviews</p>
        <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-[11.5px] font-semibold px-2.5 py-1 rounded-full mt-2 self-start">
          <svg width="12" height="12" viewBox="0 0 24 24" className="text-[#ff385c]"><use href="#i-heart"/></svg>
          Supports maternal health
        </span>
        <div className="flex justify-between items-end mt-2">
          <p className="text-[15px] font-semibold text-gray-900">{kes(prop.price)} <span className="text-gray-500 font-normal text-sm">night</span></p>
          <span className="bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] text-white px-3 py-1.5 rounded-lg text-sm font-semibold group-hover:brightness-110 transition">View</span>
        </div>
      </Link>
      <FavoriteButton id={prop.id} name={prop.name} />
    </div>
  );
}
