import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PropertyGallery from "../../../components/PropertyGallery";
import ReserveCard from "../../../components/ReserveCard";
import MessageHost from "../../../components/MessageHost";
import FavoriteButton from "../../../components/FavoriteButton";
import { PROPERTIES, SUB_COUNTY_META, getProperty } from "../../../lib/data";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = getProperty(Number(id));
  return { title: p ? `${p.name} · ${p.type} in ${p.subCounty} | Chalbi` : "Property | Chalbi" };
}

export default function PropertyPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="max-w-[1120px] mx-auto px-6 py-6"><div className="h-[420px] rounded-2xl bg-gray-100" /></div>}>
      <PropertyContent params={props.params} />
    </Suspense>
  );
}

async function PropertyContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProperty(Number(id));
  if (!p) notFound();

  const highlights = [
    { icon: "#i-heart", title: "Your stay supports maternal health", body: "A share of every booking funds the Kalacha maternal waiting shelters and obstetric fistula surgeries." },
    { icon: "#i-users", title: `Sleeps up to ${p.maxGuests}`, body: `${p.beds} bed${p.beds === 1 ? "" : "s"} · ${p.baths} bathroom${p.baths === 1 ? "" : "s"}.` },
    { icon: "#i-mountain", title: `Set in ${p.locationName}, ${p.subCounty}`, body: "One of 45 properties across Marsabit County, listed in one place." },
  ];

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-6">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link><span>/</span>
        <Link href={`/marsabit/${SUB_COUNTY_META[p.subCounty].slug}`} className="hover:underline">{p.subCounty}</Link><span>/</span>
        <Link href={`/list?sub=${encodeURIComponent(p.subCounty)}&loc=${p.location}`} className="hover:underline">{p.locationName}</Link><span>/</span>
        <span className="text-gray-900">{p.name}</span>
      </nav>

      <div className="flex items-start justify-between gap-4">
        <h1 className="text-[26px] font-semibold tracking-tight text-gray-900">{p.name}</h1>
        <FavoriteButton id={p.id} name={p.name} variant="inline" />
      </div>
      <p className="text-sm text-gray-700 mt-1 mb-5 flex flex-wrap items-center gap-x-2">
        <span className="inline-flex items-center gap-1 font-semibold"><svg width="13" height="13" viewBox="0 0 24 24"><use href="#i-star"/></svg>{p.rating}</span>·
        <span className="underline">{p.reviews} reviews</span>·
        <span>{p.locationName}, {p.subCounty}, Marsabit County</span>
      </p>

      <PropertyGallery images={p.images} name={p.name} />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 mt-8 items-start">
        <div>
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <h2 className="text-[22px] font-semibold">{p.type} in {p.locationName}</h2>
              <p className="text-gray-500 mt-1">Up to {p.maxGuests} guests · {p.beds} bed{p.beds === 1 ? "" : "s"} · {p.baths} bath{p.baths === 1 ? "" : "s"}</p>
            </div>
            <span className="w-14 h-14 rounded-full bg-gray-900 text-white flex items-center justify-center text-xl font-semibold shrink-0" aria-hidden>{p.host.name.charAt(0)}</span>
          </div>

          <ul className="py-6 border-b border-gray-200 grid gap-5">
            {highlights.map((h) => (
              <li key={h.title} className="flex gap-4">
                <svg width="26" height="26" viewBox="0 0 24 24" className="text-gray-900 shrink-0 mt-0.5"><use href={h.icon}/></svg>
                <div><p className="font-semibold">{h.title}</p><p className="text-sm text-gray-500">{h.body}</p></div>
              </li>
            ))}
          </ul>

          <section className="py-6 border-b border-gray-200">
            <h2 className="text-[22px] font-semibold mb-3">About this place</h2>
            <p className="text-gray-700 leading-relaxed">{p.description}</p>
          </section>

          <section className="py-6 border-b border-gray-200">
            <h2 className="text-[22px] font-semibold mb-4">What this place offers</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {p.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 text-[15px]"><svg width="20" height="20" viewBox="0 0 24 24" className="text-[#ff385c]"><use href="#i-check"/></svg>{a}</li>
              ))}
            </ul>
          </section>

          <section className="py-6 border-b border-gray-200">
            <h2 className="text-[22px] font-semibold mb-4">Meet your host</h2>
            <div className="border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-sm">
              <div className="flex flex-col items-center text-center sm:w-44 shrink-0">
                <span className="w-24 h-24 rounded-full bg-gray-900 text-white flex items-center justify-center text-4xl font-semibold">{p.host.name.charAt(0)}</span>
                <p className="mt-3 text-xl font-semibold">{p.host.name}</p>
                {p.host.verified && <p className="text-sm text-gray-500 mt-1">✓ Identity verified</p>}
              </div>
              <div className="flex-1 text-[15px] text-gray-700">
                <ul className="grid gap-1.5 mb-5">
                  <li>Hosting on Chalbi since {p.host.since}</li>
                  <li>Speaks {p.host.languages.join(" and ")}</li>
                  <li>{p.host.responseTime}</li>
                </ul>
                <MessageHost propertyId={p.id} hostName={p.host.name} propertyName={p.name} />
                <p className="text-xs text-gray-500 mt-4">To protect your payment, always pay and message through Chalbi.</p>
              </div>
            </div>
          </section>

          <section className="py-6 border-b border-gray-200">
            <h2 className="text-[22px] font-semibold mb-3">Where you&apos;ll be</h2>
            <p className="text-gray-700">{p.locationName}, {p.subCounty}, Marsabit County</p>
            <div className="mt-4 h-48 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center text-sm text-gray-500">Map arrives with the live listings</div>
          </section>

          <section className="py-6">
            <h2 className="text-[22px] font-semibold mb-4">Things to know</h2>
            <div className="grid sm:grid-cols-3 gap-6 text-sm text-gray-700">
              <div><p className="font-semibold mb-2">House rules</p><p>Check-in after 2:00 pm</p><p>Checkout before 10:00 am</p><p>No parties or events</p></div>
              <div><p className="font-semibold mb-2">Safety</p><p>Mosquito nets provided</p><p>Host reachable by message</p></div>
              <div><p className="font-semibold mb-2">Cancellation</p><p>Free cancellation up to 7 days before check-in.</p><p className="text-xs text-gray-500 mt-1">Placeholder policy, to be confirmed.</p></div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-[260px]">
          <Suspense fallback={<div className="h-[360px] rounded-2xl border border-gray-200" />}>
            <ReserveCard id={p.id} price={p.price} maxGuests={p.maxGuests} rating={p.rating} reviews={p.reviews} />
          </Suspense>
        </aside>
      </div>
    </div>
  );
}
