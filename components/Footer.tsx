import Link from "next/link";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="print:hidden bg-gray-50 border-t border-gray-200 mt-14">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12">
          <div className="md:col-span-1">
            <span className="text-[19px] font-bold text-[#ff385c]">Chalbi</span>
            <p className="text-sm font-semibold text-[#ff385c] mt-1.5">Travel that delivers care.</p>
            <p className="text-[13.5px] text-gray-500 mt-3 max-w-sm leading-relaxed">
              A social enterprise listing all 45 properties in Marsabit County in one place. A share of every booking supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold text-[13px] text-gray-900 mb-3">Explore</h5>
            <div className="flex flex-col gap-1.5 text-[13.5px] text-gray-500">
              <Link href="/" className="hover:underline hover:text-gray-900">Stays</Link>
              <Link href="/marsabit" className="hover:underline hover:text-gray-900">Marsabit</Link>
              <Link href="/marsabit/saku" className="hover:underline hover:text-gray-900">Saku</Link>
              <Link href="/invoice" className="hover:underline hover:text-gray-900">Booking confirmation</Link>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-[13px] text-gray-900 mb-3">Chalbi</h5>
            <div className="flex flex-col gap-1.5 text-[13.5px] text-gray-500">
              <Link href="/impact" className="hover:underline hover:text-gray-900">Our Impact</Link>
              <Link href="/list-your-property" className="hover:underline hover:text-gray-900">List your property</Link>
              <Link href="/contact" className="hover:underline hover:text-gray-900">Contact</Link>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-[13px] text-gray-900 mb-3">Support</h5>
            <div className="flex flex-col gap-1.5 text-[13.5px] text-gray-500">
              <Link href="/help" className="hover:underline hover:text-gray-900">Help centre</Link>
              <Link href="/cancellation" className="hover:underline hover:text-gray-900">Cancellation options</Link>
              <Link href="/safety" className="hover:underline hover:text-gray-900">Safety information</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-6 border-t border-gray-200 text-[13px] text-gray-500">
          <span>© <CurrentYear /> Chalbi · Design mockup — placeholder data only.</span>
          <span>Travel that delivers care.</span>
        </div>
      </div>
    </footer>
  );
}