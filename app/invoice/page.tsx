import { Suspense } from "react";
import InvoiceClient from "./InvoiceClient";

export default function InvoicePage() {
  return (
    <Suspense fallback={<div className="max-w-[1040px] mx-auto px-6 py-12 text-gray-500">Loading invoice…</div>}>
      <InvoiceClient />
    </Suspense>
  );
}
