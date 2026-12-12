"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A reminder, near the foot of every page, of where each booking goes. */
export default function RemindBand() {
  const path = usePathname();
  if (path.startsWith("/impact") || path.startsWith("/invoice")) return null;
  return (
    <section className="print:hidden max-w-[1280px] w-full mx-auto px-6 mt-16" aria-label="Where your booking goes">
      <div className="bg-surface rounded-[40px_10px_40px_10px] p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-5">
        <span className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-brand shadow-sm shrink-0">
          <svg width="26" height="26" viewBox="0 0 24 24"><use href="#i-heart" /></svg>
        </span>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl leading-snug">Every stay supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.</h3>
          <p className="text-muted mt-2 max-w-3xl">Twenty percent of every booking made on Chalbi is directed to maternal health across Marsabit County.</p>
        </div>
        <Link href="/impact" className="shrink-0 self-start md:self-center border border-brand text-deep font-semibold rounded-lg px-5 py-3 hover:bg-soft transition">See the impact</Link>
      </div>
    </section>
  );
}
