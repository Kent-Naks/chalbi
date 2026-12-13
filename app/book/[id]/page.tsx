import { Suspense } from "react";
import { notFound } from "next/navigation";
import BookClient from "./BookClient";
import { PROPERTIES, getProperty } from "../../../lib/data";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: String(p.id) }));
}

export default function BookPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="max-w-[1500px] mx-auto px-6 py-10 text-muted">Loading…</div>}>
      <BookContent params={props.params} />
    </Suspense>
  );
}

async function BookContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProperty(Number(id));
  if (!p) notFound();
  return (
    <Suspense fallback={<div className="max-w-[1500px] mx-auto px-6 py-10 text-muted">Loading…</div>}>
      <BookClient property={p} />
    </Suspense>
  );
}
