import Image from "next/image";
import Link from "next/link";
import Crossfade from "../components/Crossfade";
import PropertyCard from "../components/PropertyCard";
import { GUIDES } from "../lib/guides";
import { PROPERTIES, TOTAL_PROPERTIES } from "../lib/data";

// The hero cycles through photos of the listed properties, plus the Marsabit desert.
const HERO_PHOTOS = ["/images/desert-heart.jpg", ...Array.from(new Set(PROPERTIES.map((p) => p.images[0]))).slice(0, 8)];
const FEATURED = PROPERTIES.slice(0, 8);

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 pt-6">
        <div className="relative w-full h-[500px] md:h-[540px] rounded-[56px_10px_56px_10px] overflow-hidden bg-deep">
          <Crossfade images={HERO_PHOTOS} alt="Marsabit County" hold={9000} sizes="(min-width: 1280px) 1232px, 100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <div className="absolute bottom-8 md:bottom-12 left-6 md:left-12 right-6 max-w-2xl text-white">
            <span className="text-xs font-semibold tracking-widest uppercase opacity-90">Marsabit County · Kenya</span>
            <h1 className="text-4xl md:text-6xl mt-3 mb-4 leading-[1.05] text-white">Travel that delivers care.</h1>
            <p className="text-base md:text-lg opacity-95 mb-6 max-w-xl">
              Stays across Marsabit County, listed in one place. Twenty percent of every booking supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.
            </p>
            <Link href="/marsabit" className="inline-block bg-white text-deep font-semibold px-6 py-3.5 rounded-lg hover:scale-105 transition transform">
              Explore Marsabit
            </Link>
          </div>
        </div>
      </section>

      {/* Stays */}
      <section className="max-w-[1280px] mx-auto px-6 pt-14">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-3xl">Stays</h2>
          <Link href="/list" className="text-sm font-semibold text-brand hover:underline">See all {TOTAL_PROPERTIES}</Link>
        </div>
        <ul className="bleed flex gap-5 overflow-x-auto no-scrollbar snap-x pb-4">
          {FEATURED.map((p) => (
            <li key={p.id} className="w-[280px] shrink-0 snap-start"><PropertyCard prop={p} /></li>
          ))}
        </ul>
      </section>

      {/* Trending destinations */}
      <section className="max-w-[1280px] mx-auto px-6 pt-10">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-3xl">Trending destinations</h2>
          <Link href="/marsabit" className="text-sm font-semibold text-brand hover:underline">See all</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          <Link href="/marsabit" className="group">
            <div className="relative aspect-square rounded-[28px_8px_28px_8px] overflow-hidden bg-soft mb-3 shadow-sm group-hover:shadow-lg transition">
              <Image src="/images/desert-heart.jpg" alt="Marsabit" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              <span className="absolute top-3 left-3 bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-md">Trending</span>
            </div>
            <h3 className="text-lg">Marsabit</h3>
            <p className="text-sm text-muted">{TOTAL_PROPERTIES} properties</p>
          </Link>

          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/explore/${g.slug}`} className="group">
              <div className="relative aspect-square rounded-[28px_8px_28px_8px] overflow-hidden bg-soft mb-3 shadow-sm group-hover:shadow-lg transition">
                <Image src={g.hero} alt={g.title} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
              <h3 className="text-lg">{g.title}</h3>
              <p className="text-sm text-muted">{g.cardBlurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
