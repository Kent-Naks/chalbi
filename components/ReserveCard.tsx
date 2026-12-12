"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Money, { useMoney } from "./Money";
import { useUser } from "../lib/prefs";
import { nightsBetween, priceBreakdown, type Rate } from "../lib/data";

const field = "w-full bg-transparent text-sm outline-none";

const GUEST_CAP = 20; // the guest picker stops here; larger groups message the host

export default function ReserveCard({ id, rates, defaultRate, maxGuests }: {
  id: number; rates: Rate[]; defaultRate: number; maxGuests: number;
}) {
  const router = useRouter();
  const money = useMoney();
  const [user] = useUser();
  const params = useSearchParams();
  const [checkIn, setCheckIn] = useState(params.get("in") ?? "");
  const [checkOut, setCheckOut] = useState(params.get("out") ?? "");
  const [guests, setGuests] = useState(Math.min(Number(params.get("guests")) || 1, maxGuests, GUEST_CAP));
  const roomParam = Number(params.get("room"));
  const [room, setRoom] = useState(Number.isInteger(roomParam) && roomParam >= 0 && roomParam < rates.length && params.has("room") ? roomParam : defaultRate);
  const price = rates[room].price;
  const [error, setError] = useState("");

  const nights = nightsBetween(checkIn, checkOut);
  const b = priceBreakdown(price, nights);

  function reserve() {
    if (!nights) {
      setError(checkIn && checkOut ? "Check-out must be after check-in." : "Choose your check-in and check-out dates.");
      return;
    }
    const now = new Date(); // read on click only
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (checkIn < todayIso) {
      setError("Check-in can't be in the past.");
      return;
    }
    const dest = `/book/${id}?in=${checkIn}&out=${checkOut}&guests=${guests}&room=${room}`;
    // Booking needs an account: send the visitor to create one, then straight back here.
    router.push(user ? dest : `/signin?why=book&next=${encodeURIComponent(dest)}`);
  }

  return (
    <div className="border border-line rounded-[30px_8px_30px_8px] p-6 shadow-[0_10px_34px_rgba(20,30,28,0.14)] bg-white">
      <div className="flex items-baseline justify-between mb-4">
        <p><span className="text-[26px] font-display text-deep"><Money kes={price} /></span> <span className="text-gray-500 text-sm">night</span></p>
      </div>

      <div className="border border-line rounded-xl overflow-hidden bg-white">
        <div className="grid grid-cols-2">
          <label className="p-3 border-r border-line">
            <span className="block text-[10px] font-bold uppercase tracking-wide">Check-in</span>
            <input type="date" value={checkIn} onChange={(e) => { setCheckIn(e.target.value); setError(""); }} className={field} />
          </label>
          <label className="p-3">
            <span className="block text-[10px] font-bold uppercase tracking-wide">Check-out</span>
            <input type="date" value={checkOut} min={checkIn || undefined} onChange={(e) => { setCheckOut(e.target.value); setError(""); }} className={field} />
          </label>
        </div>
        <label className="block p-3 border-t border-line">
          <span className="block text-[10px] font-bold uppercase tracking-wide">Room and rate</span>
          <select value={room} onChange={(e) => setRoom(Number(e.target.value))} className={field}>
            {rates.map((r, i) => (
              <option key={r.label} value={i}>{r.label} · {money(r.price)}</option>
            ))}
          </select>
        </label>
        <label className="block p-3 border-t border-line">
          <span className="block text-[10px] font-bold uppercase tracking-wide">Guests</span>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={field}>
            {Array.from({ length: Math.min(maxGuests, GUEST_CAP) }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} guest{n === 1 ? "" : "s"}</option>
            ))}
          </select>
        </label>
      </div>

      {maxGuests > GUEST_CAP && <p className="text-xs text-gray-500 mt-2">Sleeps up to {maxGuests}. For groups of more than {GUEST_CAP}, message the host.</p>}
      {error && <p role="alert" className="text-sm text-red-700 mt-3">{error}</p>}

      <button type="button" onClick={reserve} className="mt-4 w-full bg-brand text-white py-3.5 rounded-lg font-semibold hover:bg-deep transition">
        Reserve
      </button>
      <p className="text-center text-[13px] text-gray-500 mt-3">You won&apos;t be charged yet. You need a Chalbi account to book.</p>

      {nights > 0 && (
        <div className="mt-5 text-[15px]">
          <div className="flex justify-between py-1"><span className="underline"><Money kes={price} /> × {nights} night{nights === 1 ? "" : "s"}</span><span><Money kes={b.subtotal} /></span></div>
          <div className="flex justify-between pt-4 mt-3 border-t border-gray-200 font-semibold"><span>Total</span><span><Money kes={b.total} /></span></div>
          <p className="mt-3 flex items-center gap-2 text-[13px] text-gray-600"><svg width="16" height="16" viewBox="0 0 24 24" className="text-brand shrink-0"><use href="#i-heart"/></svg><span><Money kes={b.impact} /> (20%) of this booking supports maternal health.</span></p>
        </div>
      )}
    </div>
  );
}
