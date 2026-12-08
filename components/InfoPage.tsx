import Link from "next/link";

export default function InfoPage({ title, lede, draft, children }: { title: string; lede: string; draft?: boolean; children: React.ReactNode }) {
  return (
    <div className="max-w-[760px] mx-auto px-6 py-10">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-6">
        <Link href="/" className="hover:underline">Chalbi</Link><span>/</span><span className="text-gray-900">{title}</span>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="text-gray-600 mt-2 leading-relaxed">{lede}</p>
      {draft && (
        <p className="mt-5 text-[13px] bg-[#fff8f9] border border-[#ffd9df] rounded-xl px-4 py-3 text-gray-700">
          <strong>Draft:</strong> this page is a working draft for the Chalbi team to review before launch.
        </p>
      )}
      <div className="mt-8 grid gap-8">{children}</div>
    </div>
  );
}
