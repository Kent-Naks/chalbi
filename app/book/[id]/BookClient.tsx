"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Money from "../../../components/Money";
import { formatRange, getRate, kes, nightsBetween, priceBreakdown, type Property } from "../../../lib/data";
import { useCurrency, useHydrated, useUser } from "../../../lib/prefs";

const field = "w-full border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand";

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

  const hydrated = useHydrated();
  const [user] = useUser();
  const [method, setMethod] = useState<"mpesa" | "card" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNo, setCardNo] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  const back = `/property/${p.id}?${new URLSearchParams({ in: checkIn, out: checkOut, guests: String(guests), room: String(roomIndex) }).toString()}`;

  // Booking needs an account. Wait for the browser to report whether there is one.
  const here = `/book/${p.id}?${params.toString()}`;
  useEffect(() => {
    if (hydrated && !user) router.replace(`/signin?why=book&next=${encodeURIComponent(here)}`);
  }, [hydrated, user, router, here]);
  // Fill the guest details from the account once, and pick the likely payment method.
  const [prefCurrency] = useCurrency();
  useEffect(() => {
    if (!hydrated || !user) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time prefill from the saved account
    setName((n) => n || user.name);
    setEmail((m) => m || user.email);
    setMethod((m) => m ?? (prefCurrency === "KES" ? "mpesa" : "card"));
  }, [hydrated, user, prefCurrency]);

  if (!hydrated || !user) {
    return <div className="max-w-[560px] mx-auto px-6 py-24 text-center text-muted" role="status">Checking your account…</div>;
  }

  if (!nights) {
    return (
      <div className="max-w-[560px] mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">Choose your dates first</h1>
        <p className="text-gray-500 mt-2">We need check-in and check-out dates before you can pay.</p>
        <Link href={`/property/${p.id}`} className="inline-block mt-6 bg-deep text-white rounded-lg px-5 py-3 font-semibold">Back to {p.name}</Link>
      </div>
    );
  }

  function pay(e: React.FormEvent) {
    e.preventDefault();
    const how = method ?? "mpesa";
    if (how === "mpesa") {
      if (!normalizeMpesa(phone)) { setError("Enter a valid Safaricom number, e.g. 0712 345 678."); return; }
    } else {
      const num = cardNo.replace(/\D/g, ""), ex = cardExp.replace(/\D/g, ""), mm = Number(ex.slice(0, 2));
      if (!cardName.trim()) { setError("Enter the name on the card."); return; }
      if (num.length < 13) { setError("Enter the full card number."); return; }
      if (ex.length < 4 || mm < 1 || mm > 12) { setError("Enter the expiry as MM / YY."); return; }
      if (cardCvc.length < 3) { setError("Enter the 3 or 4 digit security code."); return; }
    }
    setError("");
    setPaying(true);
    // Demo only: the real M-Pesa STK Push (Safaricom Daraja) and card processing are wired in later.
    setTimeout(() => {
      const q = new URLSearchParams({ id: String(p.id), in: checkIn, out: checkOut, guests: String(guests), room: String(roomIndex), name: name.trim(), method: how });
      router.push(`/invoice?${q.toString()}`);
    }, 2200);
  }

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href={back} aria-label="Back to property" className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center"><svg width="16" height="16" viewBox="0 0 24 24"><use href="#i-chev-left"/></svg></Link>
        <h1 className="text-4xl">Confirm and pay</h1>
      </div>

      <p className="mb-8 text-[13px] bg-soft border border-line rounded-xl px-4 py-3 text-gray-700">
        <strong>Demo mode:</strong> no money is taken, so please do not type a real card number. Real M-Pesa and card payments are added with the payments backend.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-14 items-start">
        <form onSubmit={pay} className="grid gap-8">
          <section>
            <h2 className="text-2xl mb-3">Your trip</h2>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Dates</span><span>{formatRange(checkIn, checkOut)}</span></div>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Room and rate</span><span className="text-right">{rate.label}</span></div>
            <div className="flex justify-between py-3 border-b border-gray-100"><span className="font-semibold">Guests</span><span>{guests} guest{guests === 1 ? "" : "s"}</span></div>
            <Link href={back} className="inline-block mt-3 text-sm font-semibold underline">Change</Link>
          </section>

          <section className="grid gap-4">
            <h2 className="text-2xl">Guest details</h2>
            <label className="grid gap-1.5 text-sm font-semibold">Full name
              <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" className={field} />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={field} />
            </label>
          </section>

          <section className="grid gap-4">
            <h2 className="text-2xl">How would you like to pay?</h2>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3" role="tablist" aria-label="Payment method">
              {([["mpesa", "M-Pesa", "Mobile money, Kenya"], ["card", "Card", "Visa, Mastercard, Amex"]] as const).map(([key, title, sub]) => (
                <button key={key} type="button" role="tab" aria-selected={method === key} onClick={() => { setMethod(key); setError(""); }}
                  className={`text-left rounded-[22px_6px_22px_6px] border-2 px-4 py-3.5 transition ${method === key ? "border-brand bg-soft" : "border-line hover:border-brand"}`}>
                  <span className="block font-semibold text-deep">{title}</span><span className="block text-xs text-muted">{sub}</span>
                </button>
              ))}
            </div>

            {method !== "card" ? (
              <label className="grid gap-1.5 text-sm font-semibold">M-Pesa phone number
                <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} autoComplete="tel" placeholder="0712 345 678" className={field} />
              </label>
            ) : (
              <div className="grid gap-4">
                <label className="grid gap-1.5 text-sm font-semibold">Name on card
                  <input value={cardName} onChange={(e) => { setCardName(e.target.value); setError(""); }} autoComplete="cc-name" className={field} />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">Card number
                  <input inputMode="numeric" value={cardNo} maxLength={23} autoComplete="cc-number" placeholder="1234 1234 1234 1234"
                    onChange={(e) => { setCardNo(e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim()); setError(""); }} className={field} />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="grid gap-1.5 text-sm font-semibold">Expiry
                    <input inputMode="numeric" value={cardExp} maxLength={7} autoComplete="cc-exp" placeholder="MM / YY"
                      onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCardExp(d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d); setError(""); }} className={field} />
                  </label>
                  <label className="grid gap-1.5 text-sm font-semibold">Security code
                    <input inputMode="numeric" value={cardCvc} maxLength={4} autoComplete="cc-csc" placeholder="CVC"
                      onChange={(e) => { setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }} className={field} />
                  </label>
                </div>
                <p className="text-xs text-muted">Your card is charged {kes(b.total)} in Kenya shillings. Your bank converts it to your own currency at its own rate.</p>
              </div>
            )}
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          </section>

          <button type="submit" disabled={paying} className="bg-brand text-white py-4 rounded-lg font-semibold hover:bg-deep transition disabled:opacity-70">
            {paying ? (method === "card" ? "Authorising your card…" : "Waiting for M-Pesa confirmation…") : method === "card" ? `Pay ${kes(b.total)} by card` : `Pay ${kes(b.total)} with M-Pesa`}
          </button>
          {paying && <p className="text-sm text-gray-500 -mt-4" role="status">Demo: simulating the payment.</p>}
        </form>

        <aside className="md:sticky md:top-[calc(var(--hdr)+20px)] border border-line rounded-2xl p-6 shadow-sm bg-white">
          <div className="flex gap-4 pb-5 border-b border-line">
            <div className="relative w-28 h-24 rounded-xl overflow-hidden bg-gray-200 shrink-0"><Image src={p.images[0]} alt={p.name} fill sizes="112px" className="object-cover" /></div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">{p.type} in {p.locationName}, {p.subCounty}</p>
              <p className="font-semibold truncate">{p.name}</p>
              <p className="text-xs mt-1 text-gray-500">{rate.label}</p>
            </div>
          </div>
          <h2 className="text-xl mt-5 mb-3">Price details</h2>
          <div className="flex justify-between py-1"><span><Money kes={rate.price} /> × {nights} night{nights === 1 ? "" : "s"}</span><span><Money kes={b.subtotal} /></span></div>
          <div className="flex justify-between pt-4 mt-3 border-t border-line font-semibold"><span>Total</span><span><Money kes={b.total} /></span></div>
          <p className="text-xs text-muted mt-2">You are charged {kes(b.total)} in Kenya shillings.</p>
          <p className="mt-4 flex items-center gap-2 text-[13px] text-gray-600"><svg width="16" height="16" viewBox="0 0 24 24" className="text-brand shrink-0"><use href="#i-heart"/></svg><span><Money kes={b.impact} /> (20%) supports maternal health in Marsabit.</span></p>
        </aside>
      </div>
    </div>
  );
}
