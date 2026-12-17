"use client";

import Honeypot, { caughtBot } from "../../components/Honeypot";
import Link from "next/link";
import { useState } from "react";
import Reveal from "../../components/Reveal";
import PhotoUploader, { MIN_PHOTOS, type UploadPhoto } from "../../components/PhotoUploader";
import { AMENITY_OPTIONS, PHOTO_CATEGORIES, REQUIRED_PHOTO_CATEGORIES, SUB_COUNTIES, TYPE_LABEL, getLocation, locationsOf, type SubCounty } from "../../lib/data";

const input = "w-full border border-line rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand aria-[invalid=true]:border-red-700";

type Values = {
  name: string; subCounty: string; location: string; type: string; description: string;
  bedrooms: string; bathrooms: string; maxGuests: string; price: string;
  directions: string;
  amenities: string[];
  contact: string; phone: string; email: string;
  agree: boolean;
};

const EMPTY: Values = {
  name: "", subCounty: "", location: "", type: "", description: "", bedrooms: "", bathrooms: "", maxGuests: "", price: "",
  directions: "", amenities: [], contact: "", phone: "", email: "", agree: false,
};

const MIN_DESCRIPTION = 50;
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const isKenyanPhone = (s: string) => /^(?:\+?254|0)[17]\d{8}$/.test(s.replace(/[\s-]/g, ""));
const positive = (s: string) => Number.isFinite(Number(s)) && Number(s) >= 1;

function validate(v: Values, photos: UploadPhoto[]) {
  const e: Record<string, string> = {};
  if (!v.name.trim()) e.name = "Enter your property's name.";
  if (!v.subCounty) e.subCounty = "Choose the sub-county.";
  if (!v.location) e.location = "Choose the location.";
  if (!v.type) e.type = "Choose the property type.";
  if (v.description.trim().length < MIN_DESCRIPTION) e.description = `Describe your property in at least ${MIN_DESCRIPTION} characters (${v.description.trim().length} so far).`;
  if (!positive(v.bedrooms)) e.bedrooms = "Enter the number of bedrooms.";
  if (!positive(v.bathrooms)) e.bathrooms = "Enter the number of bathrooms.";
  if (!positive(v.maxGuests)) e.maxGuests = "Enter how many guests it sleeps.";
  if (!positive(v.price)) e.price = "Enter the price per night in KES.";
  if (!v.directions.trim()) e.directions = "Tell guests how to find you.";
  if (v.amenities.length === 0) e.amenities = "Choose at least one amenity.";
  if (photos.length < MIN_PHOTOS) e.photos = `Add at least ${MIN_PHOTOS} photos (you have ${photos.length}).`;
  else if (photos.some((p) => !p.category)) e.photos = "Choose a category for every photo.";
  else {
    const missing = REQUIRED_PHOTO_CATEGORIES.filter((c) => !photos.some((p) => p.category === c));
    if (missing.length) e.photos = `Add at least one ${missing.map((c) => c.toLowerCase()).join(" photo and one ")} photo so guests know what they are booking.`;
  }
  if (!v.contact.trim()) e.contact = "Enter the contact person's name.";
  if (!v.phone.trim()) e.phone = "Enter a phone number.";
  else if (!isKenyanPhone(v.phone)) e.phone = "Enter a valid Kenyan number, e.g. 0712 345 678.";
  if (!v.email.trim()) e.email = "Email is required.";
  else if (!isEmail(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.agree) e.agree = "Please accept the terms to submit.";
  return e;
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div data-field={id} data-error={error ? "true" : undefined} className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label} <span className="text-red-700" aria-hidden>*</span></label>
      {children}
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5">
      <h2 className="text-[26px] flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center">{n}</span>{title}
      </h2>
      {children}
    </section>
  );
}

export default function ListYourPropertyPage() {
  const [v, setV] = useState<Values>(EMPTY);
  const [photos, setPhotos] = useState<UploadPhoto[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [done, setDone] = useState<{ ref: string; first: string; email: string; photoCount: number; byCategory: [string, number][] } | null>(null);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (attempted) setErrors(validate(next, photos));
  };

  function changePhotos(next: UploadPhoto[]) {
    setPhotos(next);
    if (attempted) setErrors(validate(v, next));
  }

  function toggleAmenity(a: string) {
    set("amenities", v.amenities.includes(a) ? v.amenities.filter((x) => x !== a) : [...v.amenities, a]);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (caughtBot(e.currentTarget, "list-your-property")) return;
    setAttempted(true);
    const found = validate(v, photos);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLElement>("[data-error='true']");
        first?.scrollIntoView({ behavior: "smooth", block: "center" });
        first?.querySelector<HTMLElement>("input, select, textarea, button")?.focus({ preventScroll: true });
      });
      return;
    }
    // Demo: nothing is sent anywhere yet. The real submission goes to the
    // approval queue once the database backend exists.
    const counts = new Map<string, number>();
    photos.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    setDone({
      ref: `CHB-APP-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      first: v.contact.trim().split(/\s+/)[0],
      email: v.email.trim(),
      photoCount: photos.length,
      byCategory: PHOTO_CATEGORIES.filter((c) => counts.has(c)).map((c) => [c, counts.get(c)!]),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setV(EMPTY);
    setErrors({});
    setAttempted(false);
    setDone(null);
  }

  const err = (k: string) => errors[k];
  const chosenLocation = getLocation(v.location);
  const a = (k: string) => ({ id: k, "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });

  return (
    <div className="max-w-[1500px] mx-auto px-4 sm:px-6 pb-16">

      {done ? (
        <div className="max-w-[760px] mx-auto mt-10 border border-line bg-soft rounded-[30px_8px_30px_8px] p-8">
          <div className="w-14 h-14 bg-brand rounded-full flex items-center justify-center text-white mb-5"><svg width="26" height="26" viewBox="0 0 24 24"><use href="#i-check"/></svg></div>
          <h1 className="text-2xl font-bold tracking-tight">Thank you, {done.first}. Your property is submitted for approval.</h1>
          <p className="text-ink mt-3 leading-relaxed">Our agents will reach out to you shortly, using the phone number and email you gave us ({done.email}). Once they have reviewed your details and photos and approved your listing, it goes live on Chalbi.</p>
          <dl className="mt-6 grid gap-2 text-sm bg-white border border-line rounded-xl p-5">
            <div className="flex justify-between"><dt className="text-muted">Reference</dt><dd className="font-semibold">{done.ref}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Status</dt><dd className="font-semibold">Pending approval</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Photos</dt><dd className="font-semibold text-right">{done.photoCount} ({done.byCategory.map(([c, n]) => `${c} ${n}`).join(", ")})</dd></div>
          </dl>
          <p className="text-xs text-muted mt-4">Demo: this submission is not saved or sent yet. It reaches the agents&apos; approval queue once the database backend is connected.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/" className="bg-deep text-white rounded-lg px-5 py-3 text-sm font-semibold">Back to Chalbi</Link>
            <button type="button" onClick={reset} className="border border-ink rounded-lg px-5 py-3 text-sm font-semibold hover:bg-white">List another property</button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 xl:gap-16 items-start">
          <div className="lg:sticky lg:top-[calc(var(--hdr)+20px)]">
            <div className="pagehead">
              <Reveal as="p" dir="left" className="eyebrow">For hosts</Reveal>
              <Reveal as="h1" dir="left" delay={80}>List your place with Chalbi.</Reveal>
              <Reveal as="p" dir="left" delay={160} className="t">Reach guests across Kenya and beyond, and help fund maternal care in your own county. Every section is required, and our agents review each listing before it goes live.</Reveal>
            </div>
            <div className="grid gap-4 mt-6">
              {[["Tell us about your place", "Name, location, rooms and rates, written by you."], ["Add real photos", "An exterior photo and a bedroom photo are required, so guests know what to expect."], ["We check, then it goes live", "Our agents confirm the details before your stay appears."]].map(([t, d], i) => (
                <Reveal key={t} dir={i === 1 ? "up" : i === 0 ? "left" : "right"} delay={i * 120} className="st !p-5">
                  <div className="no !text-[34px]">0{i + 1}</div><h3 className="!text-xl">{t}</h3><p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="rounded-[40px_10px_40px_10px] border border-line bg-white shadow-[0_18px_44px_rgba(19,32,30,.08)] p-6 sm:p-10 lg:mt-12">
          <p className="text-xs text-muted mb-6 font-medium"><span className="text-red-700">*</span> Required</p>

          <form onSubmit={submit} noValidate className="grid gap-12">
          <Honeypot />
            <Section n={1} title="About your property">
              <Field id="name" label="Property name" error={err("name")}>
                <input {...a("name")} value={v.name} onChange={(e) => set("name", e.target.value)} className={input} placeholder="e.g. Kalacha Guesthouse" />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="subCounty" label="Sub-county" error={err("subCounty")}>
                  <select {...a("subCounty")} value={v.subCounty} onChange={(e) => setV((cur) => ({ ...cur, subCounty: e.target.value, location: "", type: "" }))} className={input}>
                    <option value="">Choose…</option>
                    {SUB_COUNTIES.map((sc) => <option key={sc}>{sc}</option>)}
                  </select>
                </Field>
                <Field id="location" label="Location" error={err("location")}>
                  <select {...a("location")} value={v.location} disabled={!v.subCounty} onChange={(e) => setV((cur) => ({ ...cur, location: e.target.value, type: "" }))} className={input}>
                    <option value="">{v.subCounty ? "Choose…" : "Choose a sub-county first"}</option>
                    {v.subCounty && locationsOf(v.subCounty as SubCounty).map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
                  </select>
                </Field>
              </div>
              <Field id="type" label="Property type" error={err("type")} hint={chosenLocation && !chosenLocation.types.includes("banda") ? "Bandas are only available in Sibiloi and Marsabit National Park." : undefined}>
                <select {...a("type")} value={v.type} disabled={!chosenLocation} onChange={(e) => set("type", e.target.value)} className={input}>
                  <option value="">{chosenLocation ? "Choose…" : "Choose a location first"}</option>
                  {chosenLocation?.types.map((t) => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
                </select>
              </Field>
              <Field id="description" label="Description" error={err("description")} hint={`${v.description.trim().length} / ${MIN_DESCRIPTION} characters minimum. Describe the setting, the rooms and what makes a stay special.`}>
                <textarea {...a("description")} rows={5} value={v.description} onChange={(e) => set("description", e.target.value)} className={input} />
              </Field>
              <div className="grid gap-5 grid-cols-2 sm:grid-cols-4">
                <Field id="bedrooms" label="Bedrooms" error={err("bedrooms")}><input {...a("bedrooms")} type="number" min={1} inputMode="numeric" value={v.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} className={input} /></Field>
                <Field id="bathrooms" label="Bathrooms" error={err("bathrooms")}><input {...a("bathrooms")} type="number" min={1} inputMode="numeric" value={v.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} className={input} /></Field>
                <Field id="maxGuests" label="Max guests" error={err("maxGuests")}><input {...a("maxGuests")} type="number" min={1} inputMode="numeric" value={v.maxGuests} onChange={(e) => set("maxGuests", e.target.value)} className={input} /></Field>
                <Field id="price" label="Price / night (KES)" error={err("price")}><input {...a("price")} type="number" min={1} inputMode="numeric" value={v.price} onChange={(e) => set("price", e.target.value)} className={input} /></Field>
              </div>
            </Section>

            <Section n={2} title="Where to find you">
              <Field id="directions" label="Directions" error={err("directions")} hint="Landmarks and how to get there, including from the nearest main road.">
                <textarea {...a("directions")} rows={3} value={v.directions} onChange={(e) => set("directions", e.target.value)} className={input} />
              </Field>
            </Section>

            <Section n={3} title="What you offer">
              <div data-field="amenities" data-error={err("amenities") ? "true" : undefined}>
                <p className="text-sm font-semibold mb-3">Amenities <span className="text-red-700" aria-hidden>*</span></p>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2" role="group" aria-label="Amenities">
                  {AMENITY_OPTIONS.map((am) => (
                    <label key={am} className="flex items-center gap-3 py-1.5 text-sm cursor-pointer">
                      <input type="checkbox" checked={v.amenities.includes(am)} onChange={() => toggleAmenity(am)} className="w-4 h-4 accent-brand" />{am}
                    </label>
                  ))}
                </div>
                {err("amenities") && <p role="alert" className="text-sm text-red-700 mt-2">{err("amenities")}</p>}
              </div>
            </Section>

            <Section n={4} title="Photos">
              <div data-field="photos" data-error={err("photos") ? "true" : undefined}>
                <PhotoUploader photos={photos} onChange={changePhotos} error={err("photos")} />
                {err("photos") && <p role="alert" className="text-sm text-red-700 mt-3">{err("photos")}</p>}
              </div>
            </Section>

            <Section n={5} title="Your contact details">
              <Field id="contact" label="Contact person" error={err("contact")}>
                <input {...a("contact")} value={v.contact} onChange={(e) => set("contact", e.target.value)} autoComplete="name" className={input} />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="phone" label="Phone" error={err("phone")}>
                  <input {...a("phone")} type="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" className={input} placeholder="0712 345 678" />
                </Field>
                <Field id="email" label="Email" error={err("email")} hint="Our agents will use this to reach you.">
                  <input {...a("email")} type="email" value={v.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" className={input} />
                </Field>
              </div>
            </Section>

            <Section n={6} title="Agreement">
              <div data-field="agree" data-error={err("agree") ? "true" : undefined}>
                <label className="flex items-start gap-3 text-sm cursor-pointer">
                  <input id="agree" type="checkbox" checked={v.agree} onChange={(e) => set("agree", e.target.checked)} aria-invalid={err("agree") ? true : undefined} className="w-4 h-4 mt-0.5 accent-brand" />
                  <span>I confirm the details and photos are accurate and that I am allowed to list this property. I understand that 20% of each booking supports maternal health in Marsabit County, and that Chalbi&apos;s agents review every listing before it goes live. <span className="text-red-700" aria-hidden>*</span></span>
                </label>
                {err("agree") && <p role="alert" className="text-sm text-red-700 mt-2">{err("agree")}</p>}
              </div>
            </Section>

            {attempted && Object.keys(errors).length > 0 && (
              <p role="alert" className="text-sm text-red-700 bg-[#fff1ef] border border-[#f5c6bd] rounded-xl px-4 py-3">Please fix {Object.keys(errors).length} item{Object.keys(errors).length === 1 ? "" : "s"} above to submit.</p>
            )}

            <button type="submit" className="bg-brand text-white py-4 rounded-lg font-semibold hover:bg-deep transition">Submit for approval</button>
          </form>
          </div>
        </div>
      )}
    </div>
  );
}
