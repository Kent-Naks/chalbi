import Link from "next/link";
import ImpactBlock from "../../components/ImpactBlock";
import Reveal from "../../components/Reveal";
import { SUB_COUNTIES, TOTAL_PROPERTIES } from "../../lib/data";

const NEEDS = [
  ["Water", "A dependable water supply for rooms and kitchens."],
  ["Power", "Steady electricity, or the means to produce it."],
  ["Financing", "Money to renovate, expand and finish rooms."],
  ["Staff training", "Skills for hospitality, service and cooking."],
];

export default function ImpactPage() {
  return (
    <main className="max-w-[1500px] mx-auto px-4 sm:px-6 pb-16">
      <div className="pagehead">
        <Reveal as="p" dir="left" className="eyebrow">Our Impact</Reveal>
        <Reveal as="h1" dir="left" delay={80}>Every booking is a small act of care.</Reveal>
        <Reveal as="p" dir="left" delay={160} className="t">Chalbi is a social enterprise. We list stays, and part of every booking pays for safe births in Marsabit County.</Reveal>
      </div>

      <div className="-mt-6">
        <ImpactBlock stays={TOTAL_PROPERTIES} subs={SUB_COUNTIES.length} cta={false} eyebrow="Where each booking goes" title="20% gives back."
          body="Twenty percent of every booking pays for maternal waiting shelters and obstetric fistula surgeries. The rest goes to your host and to keeping Chalbi running." />
      </div>

      <section className="pt-16">
        <div className="sh"><Reveal dir="left"><p className="eyebrow">The 20%</p><h2>Two things it pays for.</h2></Reveal></div>
        <div className="big2">
          <Reveal dir="left" className="st"><div className="no">01</div><h3>Maternal waiting shelters in Kalacha</h3><p>A safe place for expectant mothers to stay close to care in the weeks before they give birth, instead of travelling far at the last minute.</p></Reveal>
          <Reveal dir="right" className="st"><div className="no">02</div><h3>Obstetric fistula surgeries</h3><p>Funding for surgery that gives women their health and their place in the community back.</p></Reveal>
        </div>
      </section>

      <section className="pt-16">
        <div className="sh">
          <Reveal dir="left"><p className="eyebrow">Supporting our hosts</p><h2>What hosts told us they need.</h2></Reveal>
          <Reveal dir="right" as="p" className="sub">Challenges named in our onboarding form. Chalbi is built to bring hosts more guests, and to learn from this list.</Reveal>
        </div>
        <div className="needs">
          {NEEDS.map(([t, d], i) => <Reveal key={t} dir="up" delay={i * 100} className="need"><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </section>

      <Reveal dir="up" className="text-center mt-10"><Link href="/stays" className="pbtn">Book a stay that gives back</Link></Reveal>
    </main>
  );
}
