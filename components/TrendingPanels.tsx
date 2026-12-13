import Link from "next/link";
import Crossfade from "./Crossfade";
import Reveal from "./Reveal";
import { PROPERTIES, SUB_COUNTIES, SUB_COUNTY_COUNTS, SUB_COUNTY_META, locationsOf } from "../lib/data";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

// The four sub-county panels. Each cycles through photos of the stays in that sub-county.
export default function TrendingPanels({ id = "places" }: { id?: string }) {
  return (
    <section id={id} className="pt-16">
      <div className="sh">
        <Reveal dir="left"><p className="eyebrow">Trending destinations</p><h2>Where do you want to wake up?</h2></Reveal>
        <Reveal dir="right" as="p" className="sub">Each place keeps its own character. Open one to see who is hosting there.</Reveal>
      </div>
      <div className="panels">
        {SUB_COUNTIES.map((s, i) => {
          const meta = SUB_COUNTY_META[s];
          const photos = Array.from(new Set(PROPERTIES.filter((p) => p.subCounty === s).map((p) => p.images[0])));
          const imgs = (photos.length ? photos : [meta.image]).slice(0, 4);
          const n = SUB_COUNTY_COUNTS[s] ?? 0;
          return (
            <Reveal key={s} dir="right" delay={i * 120} className="panel">
              <Link href={`/marsabit/${meta.slug}`} aria-label={`${s}, ${n} stays`} className="absolute inset-0 z-[3]" />
              <Crossfade images={imgs} alt={s} hold={7000 + i * 900} sizes="(min-width: 1024px) 25vw, 80vw" />
              <span className="n">{n} {n === 1 ? "stay" : "stays"}</span>
              <span className="pin">
                <h3>{s}</h3>
                <span className="tag">{meta.blurb}</span>
                <span className="lc">{locationsOf(s).slice(0, 4).map((l) => <span key={l.slug}>{l.name}</span>)}</span>
                <span className="go">Explore <Arrow /></span>
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
