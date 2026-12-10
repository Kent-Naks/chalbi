import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PropertyCard from "../../../components/PropertyCard";
import { PROPERTIES } from "../../../lib/data";
import { GUIDES, getGuide } from "../../../lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  return { title: g ? `${g.title} | Chalbi` : "Explore | Chalbi" };
}

export default function ExplorePage(props: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="max-w-[1280px] mx-auto px-6 py-6"><div className="h-[360px] rounded-3xl bg-gray-100" /></div>}>
      <Guide params={props.params} />
    </Suspense>
  );
}

async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();

  const cultural = /cultur|gabra|manyatta|dance/i;
  const stays = g.locations
    ? PROPERTIES.filter((p) => g.locations!.includes(p.location))
    : g.sub
      ? PROPERTIES.filter((p) => p.subCounty === g.sub)
      : PROPERTIES.filter((p) => cultural.test(`${p.attractions.join(" ")} ${p.roomTypes.join(" ")}`));
  const seeAll = g.locations ? `/list?loc=${g.locations[0]}` : g.sub ? `/list?sub=${encodeURIComponent(g.sub)}` : "/list";
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-6">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link><span>/</span>
        <span className="text-gray-900">{g.title}</span>
      </nav>

      <div className="relative w-full h-[380px] rounded-3xl overflow-hidden bg-gray-200 mb-10 flex items-end">
        <Image src={g.hero} alt={g.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="relative z-10 p-10 text-white">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{g.title}</h1>
          <p className="text-[16px] opacity-90 mt-2">{g.tagline}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 mb-12">
        <div>
          {g.intro.map((t) => <p key={t} className="text-[16px] text-gray-700 leading-relaxed mb-4">{t}</p>)}
          <p className="text-[15px] text-gray-500 italic">[Full destination write-up to come]</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-3">Don&apos;t miss</h2>
          <ul className="grid gap-2.5">
            {g.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-[15px]"><svg width="20" height="20" viewBox="0 0 24 24" className="text-[#ff385c] shrink-0"><use href="#i-check"/></svg>{h}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-14">
        {g.photos.map((src, i) => (
          <div key={src} className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-200">
            <Image src={src} alt={`${g.title}, photo ${i + 1}`} fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">{g.sub || g.locations ? `Stays near ${g.title}` : "Stays with cultural experiences nearby"}</h2>
        <Link href={seeAll} className="text-sm font-semibold text-[#ff385c] hover:underline">See all</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mb-14">
        {stays.map((p) => <PropertyCard key={p.id} prop={p} />)}
      </div>

      <h2 className="text-lg font-semibold mb-4">More to explore</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {others.map((o) => (
          <Link key={o.slug} href={`/explore/${o.slug}`} className="group relative h-40 rounded-2xl overflow-hidden bg-gray-200 flex items-end">
            <Image src={o.hero} alt={o.title} fill sizes="50vw" className="object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <span className="relative z-10 p-5 text-white font-semibold text-lg">{o.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
