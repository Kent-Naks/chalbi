import Link from "next/link";
import { IMPACT_SHARE } from "../../lib/data";

// Sample booking. Every figure on the page is derived from these values.
const INVOICE_NO = "CHB-2026-0417";
const CHECK_IN = "2026-12-11";
const NIGHTS = 3;
const PRICE_PER_NIGHT = 4500; // matches "Property Name 1" on the list page

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatStay(checkIn: string, nights: number) {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(start.getTime() + nights * 24 * 60 * 60 * 1000);
  const d = (x: Date) => x.getUTCDate();
  const m = (x: Date) => MONTHS[x.getUTCMonth()];
  const y = (x: Date) => x.getUTCFullYear();
  if (m(start) === m(end) && y(start) === y(end)) return `${d(start)} – ${d(end)} ${m(end)} ${y(end)}`;
  if (y(start) === y(end)) return `${d(start)} ${m(start)} – ${d(end)} ${m(end)} ${y(end)}`;
  return `${d(start)} ${m(start)} ${y(start)} – ${d(end)} ${m(end)} ${y(end)}`;
}

const TOTAL = PRICE_PER_NIGHT * NIGHTS;
const IMPACT_AMOUNT = Math.round(TOTAL * IMPACT_SHARE);

export default function InvoicePage() {
  return (
    <div className="max-w-[1040px] mx-auto px-6 py-12">
      
      {/* Success Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-gradient-to-r from-[#E61E4D] to-[#D70466] rounded-full flex items-center justify-center text-white mx-auto mb-5 shadow-lg">
          <svg width="30" height="30" viewBox="0 0 24 24"><use href="#i-check"/></svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Booking confirmed</h1>
        <p className="text-sm text-gray-500 mt-2">Invoice No. {INVOICE_NO} has been issued to Guest Name.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-6 items-start">
        
        {/* Invoice Card */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="flex justify-between items-center p-6 bg-gray-50 border-b border-gray-200">
            <div>
              <h3 className="font-semibold text-base">Invoice</h3>
              <span className="block text-[12.5px] text-gray-500 mt-0.5">Issued by Chalbi · Marsabit County</span>
            </div>
            <span className="text-[12.5px] font-semibold text-[#ff385c] tracking-wider uppercase">{INVOICE_NO}</span>
          </div>
          
          <div className="px-6 py-2">
            {[
              { label: "Invoice no.", value: INVOICE_NO },
              { label: "Guest name", value: "Guest Name" },
              { label: "Property", value: "Property Name 1" },
              { label: "Sub-county", value: "Saku, Marsabit" },
              { label: "Dates", value: formatStay(CHECK_IN, NIGHTS) },
              { label: "Nights", value: String(NIGHTS) },
            ].map((row, i) => (
              <div key={i} className="flex justify-between py-3.5 border-b border-gray-100 last:border-0">
                <dt className="text-sm text-gray-500">{row.label}</dt>
                <dd className="text-sm font-semibold text-gray-900 text-right">{row.value}</dd>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-baseline mx-6 py-4 border-t border-gray-200">
            <dt className="font-semibold text-[15px]">Total</dt>
            <dd className="font-bold text-2xl tracking-tight">KES {TOTAL.toLocaleString("en-KE")}</dd>
          </div>

          <div className="px-6 pb-6">
            <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white py-3.5 rounded-lg font-semibold hover:brightness-110 transition">
              <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-download"/></svg>
              Download invoice
            </button>
          </div>
        </div>

        {/* Side Info */}
        <div className="flex flex-col gap-4">
          
          <div className="bg-gray-50 rounded-2xl p-6">
            <div className="flex gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff385c] shadow-sm">
                <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-palm"/></svg>
              </div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#ff385c] shadow-sm">
                <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-drop"/></svg>
              </div>
            </div>
            <h3 className="font-semibold text-base text-gray-900">Thank you for booking with Chalbi</h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">Your stay directly supports the maternal waiting shelters in Kalacha and obstetric fistula surgeries across Marsabit County.</p>
            <span className="inline-block mt-4 text-[#ff385c] font-semibold text-[15px]">Karibu tena.</span>
          </div>

          <div className="flex items-center gap-3 bg-[#fff8f9] border border-[#ffd9df] rounded-xl p-4 text-[13.5px] font-semibold text-gray-900">
            <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#ff385c]"><use href="#i-heart"/></svg>
            <span>KES {IMPACT_AMOUNT.toLocaleString("en-KE")} from your booking goes to maternal health.</span>
          </div>

          <Link href="/" className="w-full text-center border border-gray-900 rounded-lg py-3 font-semibold hover:bg-gray-50 transition">
            Back to Chalbi
          </Link>
        </div>

      </div>
    </div>
  );
}