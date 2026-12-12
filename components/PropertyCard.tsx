import Link from "next/link";
import Crossfade from "./Crossfade";
import FavoriteButton from "./FavoriteButton";
import Money from "./Money";
import type { Property } from "../lib/data";

export default function PropertyCard({ prop, qs = "" }: { prop: Property; qs?: string }) {
  return (
    <div className="group relative flex flex-col">
      <Link href={`/property/${prop.id}${qs}`} className="flex flex-col">
        <div className="relative aspect-square w-full rounded-[28px_8px_28px_8px] overflow-hidden bg-soft mb-3 group-hover:shadow-lg transition">
          <Crossfade images={prop.images.slice(0, 5)} alt={prop.name} hold={8000} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" />
          {prop.photosArePlaceholder && <span className="absolute top-3 left-3 bg-white/95 text-muted text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm z-10">Sample photos</span>}
        </div>

        <h3 className="text-[19px] leading-snug truncate">{prop.name}</h3>
        <p className="text-sm text-muted">{prop.type} · {prop.locationName}, {prop.subCounty}</p>
        <p className="text-sm text-muted">{prop.rooms} rooms · sleeps up to {prop.maxGuests}</p>
        <span className="inline-flex items-center gap-1 bg-soft text-deep text-[11.5px] font-semibold px-2.5 py-1 rounded-full mt-2 self-start">
          <svg width="12" height="12" viewBox="0 0 24 24" className="text-brand"><use href="#i-heart"/></svg>
          20% supports maternal health
        </span>
        <div className="flex justify-between items-end mt-2">
          <p className="text-[15px] font-semibold text-ink"><span className="text-muted font-normal text-sm">From</span> <Money kes={prop.price} /> <span className="text-muted font-normal text-sm">night</span></p>
          <span className="bg-brand text-white px-3 py-1.5 rounded-lg text-sm font-semibold group-hover:bg-deep transition">View</span>
        </div>
      </Link>
      <FavoriteButton id={prop.id} name={prop.name} />
    </div>
  );
}
