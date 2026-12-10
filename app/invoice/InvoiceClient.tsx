"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { formatRange, getProperty, getRate, kes, nightsBetween, priceBreakdown } from "../../lib/data";

// Sample booking, shown when the page is opened without a real booking.
const SAMPLE = { id: 1, in: "2026-12-11", out: "2026-12-14" };

export default function InvoiceClient() {
  const params = useSearchParams();
  const hasBooking = params.has("id") && params.has("in") && params.has("out");
  const property = getProperty(Number(params.get("id") ?? SAMPLE.id)) ?? getProperty(SAMPLE.id)!;
  const checkIn = hasBooking ? params.get("in")! : SAMPLE.in;
  const checkOut = hasBooking ? params.get("out")! : SAMPLE.out;
  const nights = nightsBetween(checkIn, checkOut) || nightsBetween(SAMPLE.in, SAMPLE.out);
  const guestName = (hasBooking && params.get("name")) || "Guest Name";
  const rate = getRate(property, hasBooking ? params.get("room") : null);
  const b = priceBreakdown(rate.price, nights);

  // Reference derived from the booking so the same booking always shows the same number.
  const year = checkIn.slice(0, 4);
  const invoiceNo = `CHB-${year}-${String(property.id).padStart(2, "0")}${checkIn.slice(5, 7)}${checkIn.slice(8, 10)}`;

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-gradient-to-r from-[#E61E4D] to-[#D70466] rounded-full flex items-center justify-center text-white mx-auto mb-5 shadow-lg">
          <svg width="30" height="30" viewBox="0 0 24 24"><use href="#i-check"/></svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Booking confirmed</h1>
        <p className="text-sm text-gray-500 mt-2">Invoice No. {invoiceNo} has been issued to {guestName}.</p>
        {!hasBooking && <p className="text-xs text-gray-400 mt-1">Sample invoice. Book a stay to see your own.</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 items-start">
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-center p-6 bg-gray-50 border-b border-gray-200">
            <div>
              <h3 className="font-semibold text-base">Invoice</h3>
              <span className="block text-[12.5px] text-gray-500 mt-0.5">Issued by Chalbi · Marsabit County</span>
            </div>
            <span className="text-[12.5px] font-semibold text-[#ff385c] tracking-wider uppercase">{invoiceNo}</span>
          </div>

          <dl className="px-6 py-2">
            {[
              { label: "Invoice no.", value: invoiceNo },
              { label: "Guest name", value: guestName },
              { label: "Property", value: property.name },
              { label: "Location", value: `${property.locationName}, ${property.subCounty}` },
              { label: "Room and rate", value: `${rate.label} · ${kes(rate.price)} a night` },
              { label: "Dates", value: formatRange(checkIn, checkOut) },
              { label: "Nights", value: String(nights) },
              { label: "Guests", value: hasBooking ? String(Math.max(Number(params.get("guests")) || 1, 1)) : "2" },
            ].map((row) => (
              <div key={row.label} className="flex justify-between py-3.5 border-b border-gray-100 last:border-0">
                <dt className="text-sm text-gray-500">{row.label}</dt>
                <dd className="text-sm font-semibold text-gray-900 text-right">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex justify-between items-baseline mx-6 py-4 border-t border-gray-200">
            <span className="font-semibold text-[15px]">Total</span>
            <span className="font-bold text-2xl tracking-tight">{kes(b.total)}</span>
          </div>

          <div className="px-6 pb-6 print:hidden">
            <button type="button" onClick={() => window.print()} className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white py-3.5 rounded-lg font-semibold hover:brightness-110 transition">
              <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-download"/></svg>
              Download invoice
            </button>
            <p className="text-xs text-gray-400 text-center mt-2">Opens your browser&apos;s print dialog. Choose &ldquo;Save as PDF&rdquo;.</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 print:hidden">
          <div className="bg-gray-50 rounded-2xl p-6">
            <div className="flex gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff385c] shadow-sm"><svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-palm"/></svg></div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff385c] shadow-sm"><svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-drop"/></svg></div>
            </div>
            <h3 className="font-semibold text-base text-gray-900">Thank you for booking with Chalbi</h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">Your stay directly supports the maternal waiting shelters in Kalacha and obstetric fistula surgeries across Marsabit County.</p>
            <span className="inline-block mt-4 text-[#ff385c] font-semibold text-[15px]">Karibu tena.</span>
          </div>

          <div className="flex items-center gap-3 bg-[#fff8f9] border border-[#ffd9df] rounded-xl p-4 text-[13.5px] font-semibold text-gray-900">
            <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#ff385c]"><use href="#i-heart"/></svg>
            <span>{kes(b.impact)} from your booking goes to maternal health.</span>
          </div>

          <Link href={`/property/${property.id}`} className="w-full text-center border border-gray-900 rounded-lg py-3 font-semibold hover:bg-gray-50 transition">View property &amp; message host</Link>
          <Link href="/" className="w-full text-center text-sm font-semibold underline">Back to Chalbi</Link>
        </div>
      </div>
    </div>
  );
}
