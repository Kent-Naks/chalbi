import Link from "next/link";
import Crossfade from "../components/Crossfade";
import FeatureScenes from "../components/FeatureScenes";
import HeroWords from "../components/HeroWords";
import ImpactBlock from "../components/ImpactBlock";
import Marquees from "../components/Marquees";
import Reveal from "../components/Reveal";
import StaysRail from "../components/StaysRail";
import TrendingPanels from "../components/TrendingPanels";
import { GUIDES } from "../lib/guides";
import { PROPERTIES, SUB_COUNTIES, TOTAL_PROPERTIES } from "../lib/data";
import Image from "next/image";

// The hero cycles through photos of the listed properties, plus the Marsabit desert.
const HERO_PHOTOS = ["/images/desert-heart.jpg", ...Array.from(new Set(PROPERTIES.map((p) => p.images[0]))).slice(0, 11)];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6">
        {/* Hero */}
        <section aria-label="Why Chalbi" className="relative mt-6 h-[clamp(480px,60vw,620px)] rounded-[52px_8px_52px_8px] max-sm:rounded-[34px_6px_34px_6px] overflow-hidden bg-deep text-white">
          <Crossfade images={HERO_PHOTOS} alt="Marsabit County" hold={9000} sizes="(min-width: 1500px) 1452px, 100vw" priority />
          <div className="absolute inset-0 z-[3] bg-[linear-gradient(90deg,rgba(24,10,5,.72)_0%,rgba(24,10,5,.3)_55%,rgba(24,10,5,.05)_100%),linear-gradient(0deg,rgba(24,10,5,.5),rgba(24,10,5,0)_45%)]" />
          <div className="absolute z-[4] left-[clamp(22px,5vw,64px)] right-[22px] bottom-[clamp(26px,5vw,60px)]">
            <p className="eyebrow !text-white tracking-[.2em]">Marsabit County · Kenya</p>
            <HeroWords text="Travel that delivers care." />
            <p className="lead-in text-white text-[clamp(16px,1.7vw,20px)] max-w-[640px] [text-shadow:0_1px_14px_rgba(0,0,0,.35)]">
              Stays across Marsabit County, listed in one place. Twenty percent of every booking supports maternal waiting shelters in Kalacha and obstetric fistula surgeries.
            </p>
            <div className="mt-6"><Link href="/stays" className="pbtn on-dark">Explore Marsabit</Link></div>
          </div>
        </section>

        <TrendingPanels />

        <section id="stays" className="pt-16">
          <div className="sh">
            <Reveal dir="left"><h2>Stays</h2></Reveal>
            <Reveal dir="right"><Link href="/stays" className="pbtn line">See all stays</Link></Reveal>
          </div>
          <StaysRail />
        </section>

        <FeatureScenes />
      </div>

      <Marquees />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6">
        <ImpactBlock stays={TOTAL_PROPERTIES} subs={SUB_COUNTIES.length} />

        <section id="guides" className="pt-16 pb-10">
          <div className="sh">
            <Reveal dir="left"><p className="eyebrow">Discover</p><h2>Places worth the journey.</h2></Reveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDES.map((g, i) => (
              <Reveal key={g.slug} dir="up" delay={i * 100}>
                <Link href={`/explore/${g.slug}`} className="group block">
                  <div className="relative aspect-[4/5] rounded-[34px_6px_34px_6px] overflow-hidden bg-soft mb-3 shadow-sm group-hover:shadow-lg transition">
                    <Image src={g.hero} alt={g.title} fill sizes="(min-width: 1024px) 33vw, 90vw" className="object-cover" />
                  </div>
                  <h3 className="text-2xl">{g.title}</h3>
                  <p className="text-muted">{g.cardBlurb}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
