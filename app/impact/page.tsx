import Image from "next/image";
import Link from "next/link";
import { BOOKING_SPLIT } from "../../lib/data";

const EXAMPLE_TOTAL = 13500; // the sample 3-night stay on the invoice page
const pct = (n: number) => `${Math.round(n * 100)}%`;
const kes = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;

const split = [
  { label: "Your host", share: BOOKING_SPLIT.host, note: "Paid to the property that hosts you.", bar: "bg-gray-900" },
  { label: "Maternal waiting shelters, Kalacha", share: BOOKING_SPLIT.shelters, note: "Supports the shelters, and obstetric fistula surgeries.", bar: "bg-[#ff385c]" },
  { label: "Chalbi", share: BOOKING_SPLIT.chalbi, note: "Keeps the platform running.", bar: "bg-gray-400" },
];

export default function ImpactPage() {
  return (
    <div className="max-w-[1040px] mx-auto px-6 py-6">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-4">
        <Link href="/" className="hover:underline">Chalbi</Link>
        <span>/</span>
        <span className="text-gray-900">Our Impact</span>
      </nav>

      <div className="relative w-full h-[320px] rounded-3xl overflow-hidden bg-gray-200 mb-10 flex items-end">
        <Image src="/images/desert-heart.jpg" alt="Marsabit desert" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="relative z-10 p-10 text-white">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Travel that delivers care.</h1>
          <p className="text-[15px] opacity-90 max-w-xl">Chalbi is a social enterprise. A share of every booking supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight mb-2">Where your booking goes</h2>
      <p className="text-sm text-gray-500 mb-6">Example: a 3-night stay costing {kes(EXAMPLE_TOTAL)}.</p>

      <div className="flex w-full h-4 rounded-full overflow-hidden mb-6" role="img" aria-label="Booking split">
        {split.map((s) => (
          <div key={s.label} className={s.bar} style={{ width: `${s.share * 100}%` }} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-12">
        {split.map((s) => (
          <div key={s.label} className="border border-gray-200 rounded-2xl p-5 bg-white">
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-3 h-3 rounded-full ${s.bar}`} />
              <span className="text-sm font-semibold text-gray-900">{s.label}</span>
            </div>
            <p className="text-3xl font-bold tracking-tight">{pct(s.share)}</p>
            <p className="text-sm text-gray-500 mt-1">{kes(EXAMPLE_TOTAL * s.share)}</p>
            <p className="text-[13.5px] text-gray-500 mt-3">{s.note}</p>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 rounded-2xl p-7 bg-white mb-12">
        <span className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">The story</span>
        <p className="text-[15px] text-gray-500 italic">[Story of the Kalacha shelters, and impact figures, go here]</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/marsabit" className="bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white px-5 py-3 rounded-lg font-semibold hover:brightness-110 transition">Explore Marsabit</Link>
        <Link href="/list-your-property" className="border border-gray-900 px-5 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">List your property</Link>
      </div>
    </div>
  );
}
