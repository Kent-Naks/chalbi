"use client";

import Honeypot, { caughtBot } from "../../components/Honeypot";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useUser } from "../../lib/prefs";

const field = "w-full border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand";

const WHY: Record<string, string> = {
  book: "Create an account to book your stay.",
  message: "Create an account to message the host.",
};

// Only follow same-site paths after signing in.
const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/");

function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [user, setUser] = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const why = WHY[params.get("why") ?? ""];
  const next = safeNext(params.get("next"));

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (caughtBot(e.currentTarget, "signin")) return;
    if (!name.trim()) { setError("Enter your name."); return; }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setError("Enter a valid email address."); return; }
    // Demo account: kept in this browser only until the database backend is in place.
    setUser({ name: name.trim(), email: email.trim() });
    router.push(next);
  }

  return (
    <div className="max-w-[1500px] mx-auto px-6 py-12 grid md:grid-cols-[1fr_340px] gap-12 items-start">
      <div className="max-w-[460px]">
        <h1 className="text-4xl">{why ?? "Sign in to Chalbi"}</h1>
        <p className="text-muted mt-3 mb-8">
          {user ? `You are signed in as ${user.name}.` : "Create a free account, or sign in with the same name and email."}
        </p>
        {user ? (
          <div className="flex gap-3">
            <Link href={next} className="bg-brand text-white rounded-lg px-5 py-3 font-semibold hover:bg-deep transition">Continue</Link>
            <button type="button" onClick={() => setUser(null)} className="border border-brand text-deep rounded-lg px-5 py-3 font-semibold hover:bg-soft transition">Sign out</button>
          </div>
        ) : (
          <form className="grid gap-5" onSubmit={submit} noValidate>
            <Honeypot />
            <label className="grid gap-1.5 text-sm font-semibold">Full name
              <input value={name} onChange={(e) => { setName(e.target.value); setError(""); }} autoComplete="name" className={field} placeholder="Amina Hassan" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">Email
              <input value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} type="email" autoComplete="email" className={field} placeholder="you@example.com" />
            </label>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" className="bg-brand text-white py-3.5 rounded-lg font-semibold hover:bg-deep transition">Continue</button>
            <p className="text-xs text-muted">Demo: no password and nothing is sent. Your details stay in this browser until accounts go live.</p>
            <p className="text-sm text-muted text-center">New host? <Link href="/list-your-property" className="underline text-deep">List your property</Link></p>
          </form>
        )}
      </div>
      <aside className="bg-surface rounded-[30px_8px_30px_8px] p-7">
        <h2 className="text-xl mb-4">Why an account?</h2>
        <ul className="grid gap-3 text-[15px]">
          {["Bookings, invoices and payments in one place", "Message hosts before you pay", "Your preferred currency saved for next time", "Every booking gives 20% to maternal care"].map((t) => (
            <li key={t} className="flex gap-3"><svg width="20" height="20" viewBox="0 0 24 24" className="text-brand shrink-0 mt-0.5"><use href="#i-check" /></svg>{t}</li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <SignInForm />
    </Suspense>
  );
}
