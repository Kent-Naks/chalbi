import Link from "next/link";
import InfoPage from "../../components/InfoPage";

const FAQ: { group: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    group: "Booking a stay",
    items: [
      { q: "How do I book?", a: "Search or browse stays, open a property, choose your dates and guests, then press Reserve. You'll confirm your details and pay with M-Pesa." },
      { q: "Can I ask the host a question first?", a: "Yes. Open the property and press Message host. Ask about rooms, meals, transport or your dates before you book." },
      { q: "Can I save stays for later?", a: <>Tap the heart on any stay. Your <Link href="/favorites" className="underline">saved stays</Link> are kept on this device.</> },
      { q: "Can I change or cancel a booking?", a: <>See our <Link href="/cancellation" className="underline">cancellation options</Link>.</> },
    ],
  },
  {
    group: "Where your money goes",
    items: [
      { q: "How does Chalbi support maternal health?", a: <>Chalbi is a social enterprise. A share of every booking supports the maternal waiting shelters in Kalacha and obstetric fistula surgeries. See <Link href="/impact" className="underline">Our Impact</Link> for the split.</> },
    ],
  },
  {
    group: "Hosting",
    items: [
      { q: "How do I list my property?", a: <>Use <Link href="/list-your-property" className="underline">List your property</Link> and complete every section, including at least five photos with an exterior and a bedroom photo.</> },
      { q: "What happens after I submit?", a: "Our agents review your details and photos and reach out to you by phone and email. Once approved, your listing goes live." },
    ],
  },
  {
    group: "Your account",
    items: [
      { q: "Do I need an account?", a: "Accounts are coming soon. For now you can browse, save stays on your device and message hosts without one." },
    ],
  },
];

export default function HelpPage() {
  return (
    <InfoPage title="Help centre" lede="Quick answers about booking, hosting and how Chalbi works.">
      {FAQ.map((g) => (
        <section key={g.group}>
          <h2 className="text-[20px] font-semibold mb-3">{g.group}</h2>
          <div className="border border-gray-200 rounded-2xl divide-y divide-gray-200 bg-white">
            {g.items.map((it) => (
              <details key={it.q} className="group px-5 py-4">
                <summary className="cursor-pointer font-semibold text-[15px] list-none flex justify-between items-center gap-4">
                  {it.q}<span className="text-gray-400 group-open:rotate-45 transition text-xl leading-none" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-[15px] text-gray-600 leading-relaxed">{it.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <p className="text-sm text-gray-600">Still stuck? <Link href="/contact" className="underline font-semibold">Contact us</Link>.</p>
    </InfoPage>
  );
}
