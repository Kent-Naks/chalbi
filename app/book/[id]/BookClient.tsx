"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { formatRange, getRate, kes, nightsBetween, priceBreakdown, type Property } from "../../../lib/data";

const field = "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gray-900";

// Accepts 07XXXXXXXX, 01XXXXXXXX, +2547XXXXXXXX, 2547XXXXXXXX
function normalizeMpesa(input: string) {
  const d = input.replace(/[\s-]/g, "");
  const m = d.match(/^(?:\+?254|0)([17]\d{8})$/);
  return m ? `254${m[1]}` : null;
}

export default function BookClient({ property: p }: { property: Property }) {
  const router = useRouter();
  const params = useSearchParams();
  const checkIn = params.get("in") ?? "";
  const checkOut = params.get("out") ?? "";
  const guests = Math.min(Math.max(Number(params.get("guests")) || 1, 1), p.maxGuests);
  const nights = nightsBetween(checkIn, checkOut);
  const roomParam = params.get("room");
  const rate = getRate(p, roomParam);
  const roomIndex = p.rates.indexOf(rate);
  const b = priceBreakdown(rate.price, nights);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  const back = `/property/${p.id}?${new URLSearchParams({ in: checkIn, out: checkOut, guests: String(guests), room: String(roomIndex) }).toString()}`;

  if (!nights) {
    return (
      <div className="max-w-[560px] mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">Choose your dates first</h1>
        <p className="text-gray-500 mt-2">We need check-in and check-out dates before you can pay.</p>
        <Link href={`/property/${p.id}`} className="inline-block mt-6 bg-gray-900 text-white rounded-lg px-5 py-3 font-semibold">Back to {p.name}</Link>
      </div>
    );
  }

  function pay(e: React.FormEvent) {
    e.preventDefault();
    const msisdn = normalizeMpesa(phone);
    if (!msisdn) {
      setError("Enter a valid Safaricom number, e.g. 0712 345 678.");
      return;
    }
    setError("");
    setPaying(true);
    // Demo only: the real M-Pesa STK Push (Safaricom Daraja) is wired in later.
    setTimeout(() => {
      const q = new URLSearchParams({ id: String(p.id), in: checkIn, out: checkOut, guests: String(guests), room: String(roomIndex), name: name.trim() });
      router.push(`/invoice?${q.toString()}`);
    }, 2200);
  }

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href={back} aria-label="Back to property" className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"><svg width="16" height="16" viewBox="0 0 24 24"><use href="#i-chev-left"/></svg></Link>
        <h1 className="text-[28px] font-semibold tracking-tight">Confirm and pay</h1>
      </div>

      <p className="mb-8 text-[13px] bg-[#fff8f9] border border-[#ffd9df] rounded-xl px-4 py-3 text-gray-700">
        <strong>Demo mode:</strong> no money is taken. Real M-Pesa payments are added with the payments backend.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-14 items-start">
        <form onSubmit={pay} className="grid gap-8">
          <section>
            <h2 className="text-[22px] font-semibold mb-3">Your trip</h2>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Dates</span><span>{formatRange(checkIn, checkOut)}</span></div>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Room and rate</span><span className="text-right">{rate.label}</span></div>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Guests</span><span>{guests} guest{guests === 1 ? "" : "s"}</span></div>
            <Link href={back} className="inline-block mt-3 text-sm font-semibold underline">Change</Link>
          </section>

          <section className="grid gap-4">
            <h2 className="text-[22px] font-semibold">Guest details</h2>
            <label className="grid gap-1.5 text-sm font-semibold">Full name
              <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={field} />
            </label>
          </section>

          <section className="grid gap-4">
            <h2 className="text-[22px] font-semibold">Pay with</h2>
            <label className="flex items-center justify-between border-2 border-gray-900 rounded-xl px-4 py-3.5 cursor-pointer">
              <span className="flex items-center gap-3"><input type="radio" checked readOnly className="accent-gray-900" /><span className="font-semibold">M-Pesa</span></span>
              <span className="text-xs text-gray-500">STK push to your phone</span>
            </label>
            <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-3.5 text-gray-400">
              <span className="flex items-center gap-3"><input type="radio" disabled /><span>Card</span></span>
              <span className="text-xs">Coming soon</span>
            </div>
            <label className="grid gap-1.5 text-sm font-semibold">M-Pesa phone number
              <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} required autoComplete="tel" placeholder="0712 345 678" className={field} />
            </label>
            {error && <p role="alert" className="text-sm text-[#c13515]">{error}</p>}
          </section>

          <button type="submit" disabled={paying} className="bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white py-4 rounded-lg font-semibold hover:brightness-110 transition disabled:opacity-70">
            {paying ? "Waiting for M-Pesa confirmation…" : `Pay ${kes(b.total)} with M-Pesa`}
          </button>
          {paying && <p className="text-sm text-gray-500 -mt-4" role="status">Demo: simulating the M-Pesa prompt on your phone.</p>}
        </form>

        <aside className="md:sticky md:top-[260px] border border-gray-200 rounded-2xl p-6 shadow-sm bg-white">
          <div className="flex gap-4 pb-5 border-b border-gray-200">
            <div className="relative w-28 h-24 rounded-xl overflow-hidden bg-gray-200 shrink-0"><Image src={p.images[0]} alt={p.name} fill sizes="112px" className="object-cover" /></div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">{p.type} in {p.locationName}, {p.subCounty}</p>
              <p className="font-semibold truncate">{p.name}</p>
              <p className="text-xs mt-1 text-gray-500">{rate.label}</p>
            </div>
          </div>
          <h2 className="text-[20px] font-semibold mt-5 mb-3">Price details</h2>
          <div className="flex justify-between py-1"><span>{kes(rate.price)} × {nights} night{nights === 1 ? "" : "s"}</span><span>{kes(b.subtotal)}</span></div>
          <div className="flex justify-between pt-4 mt-3 border-t border-gray-200 font-semibold"><span>Total (KES)</span><span>{kes(b.total)}</span></div>
          <p className="mt-4 flex items-center gap-2 text-[13px] text-gray-600"><svg width="16" height="16" viewBox="0 0 24 24" className="text-[#ff385c] shrink-0"><use href="#i-heart"/></svg>{kes(b.impact)} supports maternal health in Marsabit.</p>
        </aside>
      </div>
    </div>
  );
}
