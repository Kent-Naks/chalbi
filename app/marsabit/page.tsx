import Image from "next/image";
import Link from "next/link";
import { SUB_COUNTY_COUNTS, TOTAL_PROPERTIES } from "../../lib/data";

export default function MarsabitPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 py-6">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link>
        <span>/</span>
        <span className="text-gray-900">Marsabit</span>
      </nav>

      {/* Hero */}
      <div className="relative w-full h-[360px] rounded-3xl overflow-hidden bg-gray-200 mb-8 flex items-end">
        <Image src="/images/desert-heart.jpg" alt="Marsabit" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="relative z-10 p-10 text-white">
          <h1 className="text-5xl font-bold tracking-tight mb-2">Marsabit</h1>
          <p className="text-[15px] opacity-90">{TOTAL_PROPERTIES} properties · Saku, North Horr, Laisamis, Moyale</p>
        </div>
      </div>

      {/* Writeup */}
      <div className="border border-gray-200 rounded-2xl p-7 bg-white mb-12">
        <span className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">About the destination</span>
        <p className="text-[15px] text-gray-500 italic">[Destination write-up goes here]</p>
      </div>

      {/* Sub-counties */}
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-6">Explore by sub-county</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        
        {/* Saku */}
        <Link href="/list?sub=Saku" className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white flex flex-col">
          <div className="relative aspect-[16/10] w-full bg-gray-200">
            <Image src="/images/maasai-horn.jpg" alt="Saku" fill className="object-cover" />
            <div className="absolute left-3 bottom-3 w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm text-gray-900 z-10">
              <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-mountain"/></svg>
            </div>
          </div>
          <div className="p-4 flex flex-col">
            <h3 className="font-semibold text-[16px] text-gray-900">Saku</h3>
            <p className="text-[13.5px] text-gray-500 mt-0.5">{SUB_COUNTY_COUNTS.Saku} properties</p>
            <span className="mt-3 border border-gray-900 rounded-lg px-3 py-1.5 text-[13px] font-semibold self-start group-hover:bg-gray-50 transition">View properties</span>
          </div>
        </Link>

        {/* North Horr */}
        <Link href="/list?sub=North%20Horr" className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white flex flex-col">
          <div className="relative aspect-[16/10] w-full bg-gray-200">
            <Image src="/images/safari-sunset.jpg" alt="North Horr" fill className="object-cover" />
            <div className="absolute left-3 bottom-3 w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm text-gray-900 z-10">
              <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-dune"/></svg>
            </div>
          </div>
          <div className="p-4 flex flex-col">
            <h3 className="font-semibold text-[16px] text-gray-900">North Horr</h3>
            <p className="text-[13.5px] text-gray-500 mt-0.5">{SUB_COUNTY_COUNTS["North Horr"]} properties</p>
            <span className="mt-3 border border-gray-900 rounded-lg px-3 py-1.5 text-[13px] font-semibold self-start group-hover:bg-gray-50 transition">View properties</span>
          </div>
        </Link>

        {/* Laisamis */}
        <Link href="/list?sub=Laisamis" className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white flex flex-col">
          <div className="relative aspect-[16/10] w-full bg-gray-200">
            <Image src="/images/salt-pan-group.jpg" alt="Laisamis" fill className="object-cover" />
            <div className="absolute left-3 bottom-3 w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm text-gray-900 z-10">
              <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-palm"/></svg>
            </div>
          </div>
          <div className="p-4 flex flex-col">
            <h3 className="font-semibold text-[16px] text-gray-900">Laisamis</h3>
            <p className="text-[13.5px] text-gray-500 mt-0.5">{SUB_COUNTY_COUNTS.Laisamis} properties</p>
            <span className="mt-3 border border-gray-900 rounded-lg px-3 py-1.5 text-[13px] font-semibold self-start group-hover:bg-gray-50 transition">View properties</span>
          </div>
        </Link>

        {/* Moyale */}
        <Link href="/list?sub=Moyale" className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition bg-white flex flex-col">
          <div className="relative aspect-[16/10] w-full bg-gray-200">
            <Image src="/images/safari-roof.jpg" alt="Moyale" fill className="object-cover" />
            <div className="absolute left-3 bottom-3 w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm text-gray-900 z-10">
              <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-camel"/></svg>
            </div>
          </div>
          <div className="p-4 flex flex-col">
            <h3 className="font-semibold text-[16px] text-gray-900">Moyale</h3>
            <p className="text-[13.5px] text-gray-500 mt-0.5">{SUB_COUNTY_COUNTS.Moyale} properties</p>
            <span className="mt-3 border border-gray-900 rounded-lg px-3 py-1.5 text-[13px] font-semibold self-start group-hover:bg-gray-50 transition">View properties</span>
          </div>
        </Link>

      </div>

      {/* Impact Box */}
      <div className="flex items-start gap-4 bg-[#fff8f9] border border-[#ffd9df] rounded-2xl p-6">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#ff385c] border border-[#ffd9df] shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-heart"/></svg>
        </div>
        <div>
          <h4 className="font-semibold text-[15px] text-gray-900">Your stay makes an impact</h4>
          <p className="text-[13.5px] text-gray-500 mt-1 max-w-3xl">A share of every booking in Marsabit County funds the maternal waiting shelters in Kalacha and obstetric fistula surgeries across the county.</p>
        </div>
      </div>

    </div>
  );
}