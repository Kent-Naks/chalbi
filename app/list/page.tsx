import { Suspense } from "react";
import ListClient from "./ListClient";

export default function ListPage() {
  return (
    <Suspense fallback={<div className="max-w-[1280px] mx-auto px-6 py-10 text-gray-500">Loading stays…</div>}>
      <ListClient />
    </Suspense>
  );
}
