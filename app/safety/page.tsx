import Link from "next/link";
import InfoPage from "../../components/InfoPage";

const SECTIONS = [
  { title: "Before you travel", items: [
    "Check current government travel advisories for northern Kenya before you set out. Conditions can change.",
    "Tell your host when you expect to arrive, and share your plans with someone at home.",
    "Ask your host about road conditions. Many routes are remote and need a suitable vehicle, fuel and spare water.",
  ]},
  { title: "In the desert", items: [
    "Carry plenty of drinking water, sun protection and a hat. Daytime heat can be extreme.",
    "Travel with a local guide for dunes, salt pans and long drives away from towns.",
    "Keep a charged phone and know that mobile signal may be patchy.",
  ]},
  { title: "Health", items: [
    "Speak to a doctor or travel clinic before you travel about vaccinations and malaria prevention.",
    "Use the mosquito nets your host provides.",
  ]},
  { title: "In an emergency", items: [
    "In Kenya, call 999 or 112 for emergency services.",
    "Tell your host straight away if something goes wrong. They know the area best.",
  ]},
];

export default function SafetyPage() {
  return (
    <InfoPage title="Safety information" lede="Practical advice for a safe stay in Marsabit County." draft>
      {SECTIONS.map((s) => (
        <section key={s.title}>
          <h2 className="text-[20px] font-semibold mb-3">{s.title}</h2>
          <ul className="grid gap-2.5">
            {s.items.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] text-gray-700 leading-relaxed"><svg width="20" height="20" viewBox="0 0 24 24" className="text-[#ff385c] shrink-0 mt-0.5"><use href="#i-check"/></svg>{t}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-gray-600">Questions about a trip? <Link href="/contact" className="underline font-semibold">Contact us</Link>.</p>
    </InfoPage>
  );
}
