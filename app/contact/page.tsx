"use client";

import Honeypot, { caughtBot } from "../../components/Honeypot";
import { useState } from "react";
import InfoPage from "../../components/InfoPage";

const input = "w-full border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand aria-[invalid=true]:border-red-700";
const TOPICS = ["Booking help", "Hosting a property", "Payments", "Partnerships and impact", "Something else"];
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export default function ContactPage() {
  const [v, setV] = useState({ name: "", email: "", topic: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (caughtBot(e.currentTarget, "contact")) return;
    const er: Record<string, string> = {};
    if (!v.name.trim()) er.name = "Enter your name.";
    if (!v.email.trim()) er.email = "Email is required.";
    else if (!isEmail(v.email.trim())) er.email = "Enter a valid email address.";
    if (!v.topic) er.topic = "Choose a topic.";
    if (v.message.trim().length < 10) er.message = "Tell us a little more (at least 10 characters).";
    setErrors(er);
    if (Object.keys(er).length) return;
    // Demo: not sent anywhere yet. Delivery arrives with the backend.
    setSent(v.name.trim().split(/\s+/)[0]);
  }

  const bind = (k: keyof typeof v) => ({
    id: k, value: v[k], "aria-invalid": errors[k] ? true : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value }),
  });
  const err = (k: string) => (errors[k] ? <p role="alert" className="text-sm text-red-700">{errors[k]}</p> : null);

  return (
    <InfoPage title="Contact" lede="Questions about a stay, hosting or our impact work? Send us a message and we'll reply by email.">
      {sent ? (
        <div className="border border-line bg-soft rounded-2xl p-8">
          <h2 className="text-xl font-bold">Thank you, {sent}.</h2>
          <p className="text-ink mt-2">We&apos;ve received your message and will reply to {v.email.trim()}.</p>
          <p className="text-xs text-muted mt-4">Demo: this message is not sent yet. Delivery arrives with the backend.</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-5">
          <Honeypot />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-1.5"><label htmlFor="name" className="text-sm font-semibold">Name <span className="text-red-700">*</span></label><input {...bind("name")} autoComplete="name" className={input} />{err("name")}</div>
            <div className="grid gap-1.5"><label htmlFor="email" className="text-sm font-semibold">Email <span className="text-red-700">*</span></label><input {...bind("email")} type="email" autoComplete="email" className={input} />{err("email")}</div>
          </div>
          <div className="grid gap-1.5"><label htmlFor="topic" className="text-sm font-semibold">Topic <span className="text-red-700">*</span></label>
            <select {...bind("topic")} className={input}><option value="">Choose…</option>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>{err("topic")}</div>
          <div className="grid gap-1.5"><label htmlFor="message" className="text-sm font-semibold">Message <span className="text-red-700">*</span></label>
            <textarea {...bind("message")} rows={6} className={input} />{err("message")}</div>
          <button type="submit" className="bg-brand text-white py-3.5 rounded-lg font-semibold hover:bg-deep transition">Send message</button>
          <p className="text-xs text-muted">Direct email and phone details will be added here before launch.</p>
        </form>
      )}
    </InfoPage>
  );
}
