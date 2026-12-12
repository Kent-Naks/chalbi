import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PropertyGallery from "../../../components/PropertyGallery";
import ReserveCard from "../../../components/ReserveCard";
import MessageHost from "../../../components/MessageHost";
import FavoriteButton from "../../../components/FavoriteButton";
import Money from "../../../components/Money";
import PropertyCard from "../../../components/PropertyCard";
import { PHOTO_CATEGORIES, PROPERTIES, SUB_COUNTY_META, TOTAL_PROPERTIES, getProperty } from "../../../lib/data";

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

  // Sample photos get sample categories until hosts tag their own when they upload.
  const categories = p.images.map((_, i) => PHOTO_CATEGORIES[i % PHOTO_CATEGORIES.length] as string);
  const nearby = PROPERTIES.filter((x) => x.subCounty === p.subCounty && x.id !== p.id).slice(0, 6);

  const highlights = [
    { icon: "#i-heart", title: "Your stay supports maternal health", body: "20% of every booking funds the Kalacha maternal waiting shelters and obstetric fistula surgeries." },
    { icon: "#i-users", title: `Sleeps up to ${p.maxGuests}`, body: `${p.rooms} room${p.rooms === 1 ? "" : "s"}${p.beds ? ` · ${p.beds} beds` : ""} · ${p.roomTypes.join(", ")}.` },
    { icon: "#i-mountain", title: `Set in ${p.locationName}, ${p.subCounty}`, body: `${p.address}. One of ${TOTAL_PROPERTIES} stays listed so far across Marsabit County.` },
  ];

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-6">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span>
        <Link href="/marsabit" className="hover:underline">Marsabit</Link><span>/</span>
        <Link href={`/marsabit/${SUB_COUNTY_META[p.subCounty].slug}`} className="hover:underline">{p.subCounty}</Link><span>/</span>
        <Link href={`/list?sub=${encodeURIComponent(p.subCounty)}&loc=${p.location}`} className="hover:underline">{p.locationName}</Link><span>/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="flex items-start justify-between gap-4">
        <h1 className="text-4xl">{p.name}</h1>
        <FavoriteButton id={p.id} name={p.name} variant="inline" />
      </div>
      <p className="text-sm text-gray-700 mt-1 mb-5 flex flex-wrap items-center gap-x-2">
        <span className="font-semibold">{p.type}</span>·
        <span>{p.locationName}, {p.subCounty}, Marsabit County</span>
      </p>

      <PropertyGallery images={p.images} name={p.name} categories={categories} />
      {p.photosArePlaceholder && <p className="text-xs text-gray-500 mt-2">Sample photos and categories. {p.name}&apos;s own photos, tagged by the host, will replace these once the listing is approved.</p>}

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-12 mt-8 items-start">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-line">
            <div>
              <h2 className="text-2xl">{p.type} in {p.locationName}</h2>
              <p className="text-gray-500 mt-1">Up to {p.maxGuests} guests · {p.rooms} room{p.rooms === 1 ? "" : "s"}{p.beds ? ` · ${p.beds} beds` : ""}</p>
            </div>
            <span className="w-14 h-14 rounded-full bg-deep text-white flex items-center justify-center text-xl font-semibold shrink-0" aria-hidden>{p.host.name.charAt(0)}</span>
          </div>

          <ul className="py-6 border-b border-line grid gap-5">
            {highlights.map((h) => (
              <li key={h.title} className="flex gap-4">
                <svg width="26" height="26" viewBox="0 0 24 24" className="text-brand shrink-0 mt-0.5"><use href={h.icon}/></svg>
                <div><p className="font-semibold">{h.title}</p><p className="text-sm text-gray-500">{h.body}</p></div>
              </li>
            ))}
          </ul>

          <section className="py-6 border-b border-line">
            <h2 className="text-2xl mb-3">About this place</h2>
            <p className="text-gray-700 leading-relaxed">{p.description}</p>
          </section>

          <section className="py-6 border-b border-line">
            <h2 className="text-2xl mb-1">Rooms and rates</h2>
            <p className="text-sm text-gray-500 mb-4">Price per night in KES, as supplied by the host.</p>
            <ul className="divide-y divide-gray-100 border border-line rounded-2xl">
              {p.rates.map((r) => (
                <li key={r.label} className="flex justify-between gap-4 px-4 py-3 text-[15px]"><span>{r.label}</span><span className="font-semibold shrink-0"><Money kes={r.price} /></span></li>
              ))}
            </ul>
            {p.rateNote && <p className="text-sm text-gray-600 mt-3">{p.rateNote}</p>}
            {p.groupRates && <p className="text-sm text-gray-600 mt-2"><span className="font-semibold">Groups:</span> {p.groupRates}</p>}
          </section>

          <section className="py-6 border-b border-line">
            <h2 className="text-2xl mb-4">What this place offers</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {p.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3 text-[15px]"><svg width="20" height="20" viewBox="0 0 24 24" className="text-brand"><use href="#i-check"/></svg>{a}</li>
              ))}
            </ul>
          </section>

          {p.conference && (
            <section className="py-6 border-b border-line">
              <h2 className="text-2xl mb-3">Meetings and events</h2>
              <p className="text-gray-700">Conference space for up to {p.conference.capacity} people{p.conference.rate ? `. Package rate as supplied by the host: ${p.conference.rate}.` : "."}</p>
              {p.conference.note && <p className="text-sm text-gray-600 mt-2">{p.conference.note}</p>}
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.conference.facilities.map((f) => <li key={f} className="text-sm bg-gray-100 text-gray-700 rounded-full px-3 py-1">{f}</li>)}
              </ul>
            </section>
          )}

          {p.attractions.length > 0 && (
            <section className="py-6 border-b border-line">
              <h2 className="text-2xl mb-4">Nearby experiences</h2>
              <ul className="flex gap-3 overflow-x-auto snap-x no-scrollbar pb-2">
                {p.attractions.map((a, i) => (
                  <li key={a} className="relative snap-start shrink-0 w-[210px] min-h-[140px] flex flex-col justify-end gap-1 rounded-[28px_6px_28px_6px] border border-line bg-gradient-to-br from-soft to-white p-4">
                    <svg width="26" height="26" viewBox="0 0 24 24" className="absolute top-4 left-4 text-brand"><use href="#i-mountain"/></svg>
                    <span className="absolute top-3 right-4 font-display text-3xl text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-semibold leading-snug">{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="py-6 border-b border-line">
            <h2 className="text-2xl mb-4">Meet your host</h2>
            <div className="border border-line rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-sm">
              <div className="flex flex-col items-center text-center sm:w-44 shrink-0">
                <span className="w-24 h-24 rounded-full bg-deep text-white flex items-center justify-center text-4xl font-semibold">{p.host.name.charAt(0)}</span>
                <p className="mt-3 text-xl font-semibold">{p.host.name}</p>
              </div>
              <div className="flex-1 text-[15px] text-gray-700">
                <ul className="grid gap-1.5 mb-5">
                  <li>Details on this page were supplied by the host through the Chalbi onboarding form.</li>
                  <li>Ask about rooms, meals, check-in times or group rates by message.</li>
                </ul>
                <MessageHost propertyId={p.id} hostName={p.host.name} propertyName={p.name} />
                <p className="text-xs text-gray-500 mt-4">To protect your payment, always pay and message through Chalbi.</p>
              </div>
            </div>
          </section>

          <section className="py-6 border-b border-line">
            <h2 className="text-2xl mb-3">Where you&apos;ll be</h2>
            <p className="text-gray-700">{p.address}, {p.locationName}, {p.subCounty}, Marsabit County</p>
            <div className="mt-4 h-48 rounded-2xl bg-gray-100 border border-line flex items-center justify-center text-sm text-gray-500">Map arrives with the live listings</div>
          </section>

          <section className="py-6">
            <h2 className="text-2xl mb-4">Things to know</h2>
            <div className="grid sm:grid-cols-3 gap-6 text-sm text-gray-700">
              <div><p className="font-semibold mb-2">House rules</p><p>Check-in and checkout times: ask the host.</p></div>
              <div><p className="font-semibold mb-2">Safety</p><p>Host reachable by message through Chalbi.</p></div>
              <div><p className="font-semibold mb-2">Cancellation</p><p>Free cancellation up to 7 days before check-in.</p><p className="text-xs text-gray-500 mt-1">Placeholder policy, to be confirmed.</p></div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-[calc(var(--hdr)+20px)]">
          <Suspense fallback={<div className="h-[360px] rounded-2xl border border-line" />}>
            <ReserveCard id={p.id} rates={p.rates} defaultRate={p.defaultRate} maxGuests={p.maxGuests} />
          </Suspense>
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="pt-14">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-1">Also in {p.subCounty}</p>
          <h2 className="text-3xl mb-5">More places nearby</h2>
          <ul className="bleed flex gap-5 overflow-x-auto no-scrollbar snap-x pb-4">
            {nearby.map((x) => <li key={x.id} className="w-[270px] shrink-0 snap-start"><PropertyCard prop={x} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
