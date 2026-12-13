import type { Metadata } from "next";
import Reveal from "../../components/Reveal";
import StaysBrowser from "../../components/StaysBrowser";
import TrendingPanels from "../../components/TrendingPanels";

export const metadata: Metadata = { title: "Stays across Marsabit County — Chalbi" };

export default function StaysPage() {
  return (
    <main className="max-w-[1500px] mx-auto px-4 sm:px-6 pb-16">
      <div className="pagehead">
        <Reveal as="p" dir="left" className="eyebrow">All of Marsabit County</Reveal>
        <Reveal as="h1" dir="left" delay={80}>Stays across the county.</Reveal>
        <Reveal as="p" dir="left" delay={160} className="t">Hotels, lodges and camps in four sub-counties, each with its own host.</Reveal>
      </div>
      <StaysBrowser />
      <TrendingPanels id="trending" />
    </main>
  );
}
