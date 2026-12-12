import Image from "next/image";
import Link from "next/link";
import CurrentYear from "./CurrentYear";
import Crossfade from "./Crossfade";

// Desert photos that fade slowly behind the footer, in this order.
const FOOTER_PHOTOS = [1, 2, 3, 4, 5, 6].map((n) => `/images/footer-${n}.jpg`);

const link = "text-[14px] text-white/90 hover:text-white hover:underline underline-offset-4 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]";
const head = "font-semibold text-[12px] tracking-[0.14em] uppercase text-[#ffd7b0] mb-3 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]";

export default function Footer() {
  return (
    <footer className="print:hidden relative isolate overflow-hidden bg-[#0b1816] text-white mt-20">
      <Crossfade images={FOOTER_PHOTOS} sequential steady hold={5000} sizes="100vw" className="z-0" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#081210]/35 via-[#081210]/60 to-[#081210]/75" aria-hidden />

      <div className="relative z-[2] max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pt-14 pb-10">
          <div>
            <span className="inline-block bg-[#fbf3e6] px-4 py-2.5 rounded-[24px_6px_24px_6px] shadow-[0_10px_30px_rgba(0,0,0,0.35)] isolate">
              <Image src="/chalbi-logo.jpg" alt="Chalbi, Desert Extreme" width={900} height={532} className="logo-blend h-[76px] w-auto" />
            </span>
            <p className="text-[15px] text-white/95 mt-4 max-w-sm leading-relaxed [text-shadow:0_1px_14px_rgba(0,0,0,0.6)]">
              Travel that delivers care. A social enterprise supporting maternal health in Marsabit County.
            </p>
          </div>

          <div>
            <h5 className={head}>Explore</h5>
            <div className="flex flex-col gap-2">
              <Link href="/" className={link}>Stays</Link>
              <Link href="/marsabit" className={link}>Marsabit</Link>
              <Link href="/marsabit/saku" className={link}>Saku</Link>
              <Link href="/favorites" className={link}>Saved stays</Link>
              <Link href="/invoice" className={link}>Booking confirmation</Link>
            </div>
          </div>

          <div>
            <h5 className={head}>Chalbi</h5>
            <div className="flex flex-col gap-2">
              <Link href="/impact" className={link}>Our Impact</Link>
              <Link href="/list-your-property" className={link}>List your property</Link>
              <Link href="/contact" className={link}>Contact</Link>
            </div>
          </div>

          <div>
            <h5 className={head}>Support</h5>
            <div className="flex flex-col gap-2">
              <Link href="/help" className={link}>Help centre</Link>
              <Link href="/cancellation" className={link}>Cancellation options</Link>
              <Link href="/safety" className={link}>Safety information</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 py-6 border-t border-white/25 text-[13px] text-white/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
          <span>© <CurrentYear /> Chalbi. A social enterprise in Marsabit County.</span>
          <span>Travel that delivers care.</span>
        </div>
      </div>
    </footer>
  );
}
