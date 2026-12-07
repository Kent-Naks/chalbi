"use client";

import Link from "next/link";
import { useState } from "react";
import { SUB_COUNTIES } from "../../lib/data";

const TYPES = ["Lodge", "Guesthouse", "Banda", "Homestay", "Desert stay"];
const field = "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gray-900";

export default function ListYourPropertyPage() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <div className="max-w-[720px] mx-auto px-6 py-10">
      <nav className="flex items-center gap-2 text-[13px] text-gray-500 mb-6">
        <Link href="/" className="hover:underline">Chalbi</Link>
        <span>/</span>
        <span className="text-gray-900">List your property</span>
      </nav>

      {submitted ? (
        <div className="border border-[#ffd9df] bg-[#fff8f9] rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Thank you, {submitted}</h1>
          <p className="text-sm text-gray-600 mt-3">Your property details are ready for the Chalbi team to review.</p>
          <p className="text-xs text-gray-500 mt-3">Demo: submissions are not saved yet. Storage arrives with the database backend.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => setSubmitted(null)} className="border border-gray-900 rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-white transition">Add another</button>
            <Link href="/" className="bg-gray-900 text-white rounded-lg px-4 py-2.5 text-sm font-semibold">Back to Chalbi</Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold tracking-tight">List your property</h1>
          <p className="text-sm text-gray-500 mt-2 mb-8">Join the stays across Marsabit County. Part of every booking supports maternal health.</p>

          <form
            className="grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setSubmitted(String(data.get("contact") ?? "").split(" ")[0] || "host");
            }}
          >
            <label className="grid gap-1.5 text-sm font-semibold">Property name
              <input name="name" required className={field} placeholder="e.g. Kalacha Guesthouse" />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">Sub-county
                <select name="subCounty" required defaultValue="" className={field}>
                  <option value="" disabled>Choose…</option>
                  {SUB_COUNTIES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">Property type
                <select name="type" required defaultValue="" className={field}>
                  <option value="" disabled>Choose…</option>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">Rooms
                <input name="rooms" type="number" min={1} required className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">Price per night (KES)
                <input name="price" type="number" min={0} required className={field} />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm font-semibold">Contact person
              <input name="contact" required className={field} />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">Phone
                <input name="phone" type="tel" required className={field} placeholder="+254…" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">Email (optional)
                <input name="email" type="email" className={field} />
              </label>
            </div>
            <label className="grid gap-1.5 text-sm font-semibold">About the property (optional)
              <textarea name="about" rows={4} className={field} />
            </label>
            <button type="submit" className="bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white py-3.5 rounded-lg font-semibold hover:brightness-110 transition">Submit property</button>
          </form>
        </>
      )}
    </div>
  );
}
