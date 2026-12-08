import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  SUB_COUNTIES, SUB_COUNTY_COUNTS, SUB_COUNTY_META, locationsOf, subCountyFromSlug,
} from "../../../lib/data";

export function generateStaticParams() {
  return SUB_COUNTIES.map((s) => ({ sub: SUB_COUNTY_META[s].slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ sub: string }> }): Promise<Metadata> {
  const { sub } = await params;
  const name = subCountyFromSlug(sub);
  return { title: name ? `${name} sub-county | Chalbi` : "Marsabit | Chalbi" };
}

export default function SubCountyPage(props: { params: Promise<{ sub: string }> }) {
  return (
    <Suspense fallback={<div className="max-w-[1280px] mx-auto px-6 py-6"><div className="h-[300px] rounded-3xl bg-gray-100" /></div>}>
      <SubCounty params={props.params} />
    </Suspense>
  );
}

async function SubCounty({ params }: { params: Promise<{ sub: string }> }) {
  const { sub: slug } = await params;
  const sub = subCountyFromSlug(slug);
  if (!sub) notFound();

  const meta = SUB_COUNTY_META[sub];
  const locations = locationsOf(sub);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-6">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link><span>/</span>
        <span className="text-gray-900">{sub}</span>
      </nav>

      <div className="relative w-full h-[300px] rounded-3xl overflow-hidden bg-gray-200 mb-10 flex items-end">
        <Image src={meta.image} alt={sub} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="relative z-10 p-10 text-white">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{sub}</h1>
          <p className="text-[15px] opacity-90 mt-2">{SUB_COUNTY_COUNTS[sub]} properties across {locations.length} locations · {meta.blurb}</p>
        </div>
      </div>

      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Choose a location</h2>
        <Link href={`/list?sub=${encodeURIComponent(sub)}`} className="text-sm font-semibold text-[#ff385c] hover:underline">See all {SUB_COUNTY_COUNTS[sub]} stays in {sub}</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {locations.map((loc) => {
          const body = (
            <>
              <div className="relative aspect-[16/10] w-full bg-gray-200">
                <Image src={loc.image} alt={loc.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${loc.count ? "group-hover:scale-105" : "grayscale opacity-70"} transition duration-500`} />
                {loc.region && <span className="absolute top-3 left-3 bg-white text-gray-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">{loc.region}</span>}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-[18px] text-gray-900">{loc.name}</h3>
                {loc.knownFor
                  ? <p className="text-[14px] text-gray-600 mt-1.5 leading-relaxed">{loc.knownFor}</p>
                  : <p className="text-[14px] text-gray-400 italic mt-1.5">[What this place is known for goes here]</p>}
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900">{loc.count === 0 ? "No stays listed yet" : `${loc.count} ${loc.count === 1 ? "property" : "properties"}`}</span>
                  {loc.count > 0 && <span className="border border-gray-900 rounded-lg px-3 py-1.5 text-[13px] font-semibold group-hover:bg-gray-50 transition">View properties</span>}
                </div>
              </div>
            </>
          );
          return loc.count > 0 ? (
            <Link key={loc.slug} href={`/list?sub=${encodeURIComponent(sub)}&loc=${loc.slug}`} className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white flex flex-col">{body}</Link>
          ) : (
            <div key={loc.slug} className="border border-gray-200 rounded-2xl overflow-hidden bg-white flex flex-col" aria-disabled="true">{body}</div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        <span className="text-gray-500">Other sub-counties:</span>
        {SUB_COUNTIES.filter((s) => s !== sub).map((s) => (
          <Link key={s} href={`/marsabit/${SUB_COUNTY_META[s].slug}`} className="font-semibold underline">{s}</Link>
        ))}
      </div>
    </div>
  );
}
