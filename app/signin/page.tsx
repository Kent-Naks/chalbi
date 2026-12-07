"use client";

import Link from "next/link";
import { useState } from "react";

const field = "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gray-900";

export default function SignInPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-[440px] mx-auto px-6 py-14">
      <h1 className="text-3xl font-bold tracking-tight">Sign in to Chalbi</h1>
      <p className="text-sm text-gray-500 mt-2 mb-8">Use your email or phone number.</p>

      {sent ? (
        <div className="border border-[#ffd9df] bg-[#fff8f9] rounded-2xl p-6">
          <p className="text-sm font-semibold text-gray-900">Accounts are not live yet.</p>
          <p className="text-sm text-gray-600 mt-2">This page is ready to connect to sign-in once the database backend is in place. You can keep browsing in the meantime.</p>
          <div className="mt-5 flex gap-3">
            <Link href="/marsabit" className="bg-gray-900 text-white rounded-lg px-4 py-2.5 text-sm font-semibold">Explore Marsabit</Link>
            <button onClick={() => setSent(false)} className="border border-gray-900 rounded-lg px-4 py-2.5 text-sm font-semibold">Back</button>
          </div>
        </div>
      ) : (
        <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="grid gap-1.5 text-sm font-semibold">Email or phone
            <input name="id" required autoComplete="username" className={field} placeholder="you@example.com or +254…" />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">Password
            <input name="password" type="password" required autoComplete="current-password" className={field} />
          </label>
          <button type="submit" className="bg-gradient-to-r from-[#E61E4D] to-[#D70466] text-white py-3.5 rounded-lg font-semibold hover:brightness-110 transition">Continue</button>
          <p className="text-sm text-gray-500 text-center">New host? <Link href="/list-your-property" className="underline text-gray-900">List your property</Link></p>
        </form>
      )}
    </div>
  );
}
