import { Suspense } from "react";
import ListClient from "./ListClient";

export default function ListPage() {
  return (
    <Suspense fallback={<div className="max-w-[1500px] mx-auto px-6 py-10 text-muted">Loading stays…</div>}>
      <ListClient />
    </Suspense>
  );
}
