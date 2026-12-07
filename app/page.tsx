import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      
      {/* Hero Section */}
      <section className="max-w-[1280px] mx-auto px-6 pt-6">
        <div className="relative w-full h-[480px] rounded-3xl overflow-hidden bg-gray-200">
          <Image 
            src="/images/desert-heart.jpg" 
            alt="Marsabit" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute bottom-10 left-10 max-w-2xl text-white">
            <span className="text-xs font-semibold tracking-widest uppercase opacity-90">Marsabit County · Kenya</span>
            <h1 className="text-4xl md:text-6xl font-bold mt-3 mb-4 tracking-tight leading-tight">Travel that delivers care.</h1>
            <p className="text-base md:text-lg opacity-95 mb-6 max-w-xl">
              All 45 properties across Marsabit County, listed in one place. A share of every booking supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.
            </p>
            <Link href="/marsabit" className="inline-block bg-white text-gray-900 font-semibold px-6 py-3.5 rounded-lg hover:scale-105 transition transform">
              Explore Marsabit
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">Trending destinations</h2>
          <Link href="/marsabit" className="text-sm font-semibold text-[#ff385c] hover:underline">See all</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {/* Marsabit (Active) */}
          <Link href="/marsabit" className="group">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 mb-3 shadow-sm group-hover:shadow-md transition">
              <Image src="/images/desert-heart.jpg" alt="Marsabit" fill className="object-cover" />
              <span className="absolute top-3 left-3 bg-[#ff385c] text-white text-xs font-semibold px-2.5 py-1 rounded-md">Trending</span>
            </div>
            <h3 className="font-semibold text-[15px] text-gray-900">Marsabit</h3>
            <p className="text-sm text-gray-500">45 properties</p>
          </Link>

          {/* Placeholders */}
          <div className="opacity-50">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 mb-3 grayscale">
              <Image src="/images/lake-sunset.jpg" alt="Lake Turkana" fill className="object-cover" />
            </div>
            <h3 className="font-semibold text-[15px] text-gray-900">Lake Turkana</h3>
            <p className="text-sm text-gray-500">Coming soon</p>
          </div>
          <div className="opacity-50">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 mb-3 grayscale">
              <Image src="/images/maasai-circle.jpg" alt="Culture" fill className="object-cover" />
            </div>
            <h3 className="font-semibold text-[15px] text-gray-900">Marsabit Culture</h3>
            <p className="text-sm text-gray-500">Coming soon</p>
          </div>
          <div className="opacity-50">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200 mb-3 grayscale">
              <Image src="/images/dune-sitting.jpg" alt="Dunes" fill className="object-cover" />
            </div>
            <h3 className="font-semibold text-[15px] text-gray-900">Chalbi Dunes</h3>
            <p className="text-sm text-gray-500">Coming soon</p>
          </div>
        </div>
      </section>

      {/* Impact Banner */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="bg-gray-50 rounded-2xl p-8 flex flex-col md:flex-row items-start gap-5">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ff385c] shadow-sm shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.3S4.8 15.8 4.8 10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.2 2.8c0 5.6-7.2 10.1-7.2 10.1Z"/></svg>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 leading-snug">Every stay supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.</h3>
            <p className="text-gray-500 mt-2 max-w-3xl">A share of every booking made on Chalbi is directed to maternal health across Marsabit County.</p>
          </div>
        </div>
      </section>

    </main>
  );
}