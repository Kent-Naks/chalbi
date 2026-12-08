import Link from "next/link";
import InfoPage from "../../components/InfoPage";

export default function CancellationPage() {
  return (
    <InfoPage title="Cancellation options" lede="What happens if your plans change." draft>
      <section className="grid sm:grid-cols-2 gap-4">
        <div className="border border-gray-200 rounded-2xl p-6 bg-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">7 or more days before check-in</p>
          <p className="text-xl font-semibold mt-2">Full refund</p>
          <p className="text-sm text-gray-600 mt-2">Cancel free of charge and get back everything you paid.</p>
        </div>
        <div className="border border-gray-200 rounded-2xl p-6 bg-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Less than 7 days before check-in</p>
          <p className="text-xl font-semibold mt-2">Nights are non-refundable</p>
          <p className="text-sm text-gray-600 mt-2">Your host may agree to rebook or refund you. Message them as early as you can.</p>
        </div>
      </section>
      <section>
        <h2 className="text-[20px] font-semibold mb-3">How to cancel</h2>
        <p className="text-gray-600 leading-relaxed">Message your host from the property page, or <Link href="/contact" className="underline">contact Chalbi</Link> with your invoice number. Refunds are returned to the M-Pesa number you paid from.</p>
      </section>
    </InfoPage>
  );
}
