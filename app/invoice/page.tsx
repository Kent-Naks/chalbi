import { Suspense } from "react";
import InvoiceClient from "./InvoiceClient";

export default function InvoicePage() {
  return (
    <Suspense fallback={<div className="max-w-[1500px] mx-auto px-6 py-12 text-muted">Loading invoice…</div>}>
      <InvoiceClient />
    </Suspense>
  );
}
