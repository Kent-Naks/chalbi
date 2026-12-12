"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LOCATIONS, SUB_COUNTIES, SUB_COUNTY_COUNTS, SUB_COUNTY_META, TOTAL_PROPERTIES, getLocation } from "../lib/data";

type Segment = "where" | "when" | "who" | null;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
function shortDate(s: string) {
  const [, m, d] = s.split("-").map(Number);
  return m && d ? `${d} ${MONTHS[m - 1]}` : "";
}

export default function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();
  const wrapRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState<Segment>(null);
  const [query, setQuery] = useState(getLocation(params.get("loc"))?.name ?? params.get("sub") ?? "");
  const [checkIn, setCheckIn] = useState(params.get("in") ?? "");
  const [checkOut, setCheckOut] = useState(params.get("out") ?? "");
  const [adults, setAdults] = useState(Number(params.get("guests")) || 0);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [view, setView] = useState({ y: 2026, m: 11 }); // reset to a real month when the calendar opens
  const [today, setToday] = useState("");

  const guests = adults + children;

  // Close the open panel on outside click or Escape.
  useEffect(() => {
    if (!active) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setActive(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  function open(seg: Exclude<Segment, null>) {
    if (seg === "when") {
      // Only read the clock on interaction, never while prerendering.
      const now = new Date();
      const t = iso(now.getFullYear(), now.getMonth(), now.getDate());
      setToday(t);
      const [y, m] = (checkIn || t).split("-").map(Number);
      setView({ y, m: m - 1 });
    }
    setActive(seg);
  }

  function pickDay(day: string) {
    if (!checkIn || checkOut) {
      setCheckIn(day);
      setCheckOut("");
    } else if (day > checkIn) {
      setCheckOut(day);
      setActive("who");
    } else {
      setCheckIn(day);
    }
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const q = query.trim().toLowerCase();
    const loc = LOCATIONS.find((l) => l.name.toLowerCase() === q) ?? (q ? LOCATIONS.find((l) => l.name.toLowerCase().startsWith(q)) : undefined);
    const sub = loc?.subCounty ?? SUB_COUNTIES.find((s) => s.toLowerCase() === q) ?? SUB_COUNTIES.find((s) => q && s.toLowerCase().startsWith(q)) ?? "";
    const next = new URLSearchParams();
    const type = params.get("type");
    if (sub) next.set("sub", sub);
    if (loc) next.set("loc", loc.slug);
    if (type) next.set("type", type);
    if (checkIn) next.set("in", checkIn);
    if (checkOut) next.set("out", checkOut);
    if (guests) next.set("guests", String(guests));
    const qs = next.toString();
    setActive(null);
    router.push(qs ? `/list?${qs}` : "/list");
  }

  const term = query.trim().toLowerCase();
  const subMatches = SUB_COUNTIES.filter((s) => !term || s.toLowerCase().includes(term));
  // Locations only appear once the visitor starts typing, so the default list stays the four sub-counties.
  const locMatches = term ? LOCATIONS.filter((l) => l.count > 0 && l.name.toLowerCase().includes(term)).slice(0, 6) : [];
  const datesLabel = checkIn ? `${shortDate(checkIn)}${checkOut ? ` – ${shortDate(checkOut)}` : ""}` : "Add dates";
  const guestsLabel = guests
    ? `${guests} guest${guests === 1 ? "" : "s"}${infants ? `, ${infants} infant${infants === 1 ? "" : "s"}` : ""}`
    : "Add guests";

  const seg = (name: Exclude<Segment, null>) =>
    `text-left rounded-full px-6 py-[calc(10px-3px*var(--k,0))] transition min-w-0 ${
      active === name ? "bg-white shadow-[0_6px_20px_rgba(0,0,0,0.18)]" : active ? "hover:bg-soft" : "hover:bg-surface"
    }`;

  return (
    <div ref={wrapRef} className="relative w-full max-w-[860px]">
      <form
        onSubmit={submit}
        role="search"
        style={{ height: "calc(66px - 18px * var(--k, 0))" }}
        className={`flex items-center rounded-full border pr-2 transition ${
          active ? "bg-surface border-line" : "bg-white border-line shadow-sm hover:shadow-md"
        }`}
      >
        <button type="button" onClick={() => open("where")} className={`${seg("where")} flex-[1.3]`} aria-expanded={active === "where"}>
          <span className="block text-xs font-semibold text-deep overflow-hidden" style={{ height: "calc(16px * (1 - var(--k, 0)))", opacity: "calc(1 - var(--k, 0) * 1.7)" }}>Where</span>
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive("where"); }}
            onFocus={() => open("where")}
            placeholder="Search destinations"
            aria-label="Where"
            className="block w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-500 outline-none truncate"
          />
        </button>
        <span className={`h-8 w-px bg-gray-300 ${active ? "opacity-0" : ""}`} />
        <button type="button" onClick={() => open("when")} className={`${seg("when")} flex-1 hidden sm:block`} aria-expanded={active === "when"}>
          <span className="block text-xs font-semibold text-deep overflow-hidden" style={{ height: "calc(16px * (1 - var(--k, 0)))", opacity: "calc(1 - var(--k, 0) * 1.7)" }}>When</span>
          <span className={`block text-sm truncate ${checkIn ? "text-gray-900" : "text-gray-500"}`}>{datesLabel}</span>
        </button>
        <span className={`h-8 w-px bg-gray-300 hidden sm:block ${active ? "opacity-0" : ""}`} />
        <button type="button" onClick={() => open("who")} className={`${seg("who")} flex-1 hidden sm:block`} aria-expanded={active === "who"}>
          <span className="block text-xs font-semibold text-deep overflow-hidden" style={{ height: "calc(16px * (1 - var(--k, 0)))", opacity: "calc(1 - var(--k, 0) * 1.7)" }}>Who</span>
          <span className={`block text-sm truncate ${guests ? "text-gray-900" : "text-gray-500"}`}>{guestsLabel}</span>
        </button>
        <button
          type="submit"
          aria-label="Search"
          className="ml-2 h-12 bg-brand text-white rounded-full flex items-center justify-center gap-2 px-4 font-semibold hover:bg-deep transition shrink-0"
        >
          <svg width="20" height="20" viewBox="0 0 24 24"><use href="#i-search"/></svg>
          {active && <span className="pr-1">Search</span>}
        </button>
      </form>

      {active === "where" && (
        <div className="absolute left-0 top-[calc(100%+8px)] w-[420px] max-w-full bg-white rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-4 z-50">
          <p className="px-3 pt-2 pb-2 text-xs font-semibold text-gray-900">Suggested destinations</p>
          <ul>
            <li>
              <button type="button" onClick={() => { setQuery(""); open("when"); }} className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 text-left">
                <span className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-900"><svg width="24" height="24" viewBox="0 0 24 24"><use href="#i-house"/></svg></span>
                <span>
                  <span className="block text-sm font-semibold text-gray-900">Anywhere in Marsabit</span>
                  <span className="block text-[13px] text-gray-500">All {TOTAL_PROPERTIES} properties</span>
                </span>
              </button>
            </li>
            {subMatches.map((sc) => (
              <li key={sc}>
                <button type="button" onClick={() => { setQuery(sc); open("when"); }} className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 text-left">
                  <span className="w-12 h-12 rounded-xl bg-soft flex items-center justify-center text-brand">
                    <svg width="24" height="24" viewBox="0 0 24 24"><use href={SUB_COUNTY_META[sc].icon}/></svg>
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-gray-900">{sc}</span>
                    <span className="block text-[13px] text-gray-500">{SUB_COUNTY_COUNTS[sc]} properties · {SUB_COUNTY_META[sc].blurb}</span>
                  </span>
                </button>
              </li>
            ))}
            {locMatches.map((l) => (
              <li key={l.slug}>
                <button type="button" onClick={() => { setQuery(l.name); open("when"); }} className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100 text-left">
                  <span className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-900">
                    <svg width="24" height="24" viewBox="0 0 24 24"><use href="#i-house"/></svg>
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-gray-900">{l.name}</span>
                    <span className="block text-[13px] text-gray-500">{l.subCounty} · {l.count} {l.count === 1 ? "property" : "properties"}</span>
                  </span>
                </button>
              </li>
            ))}
            {subMatches.length + locMatches.length === 0 && <li className="px-3 py-4 text-sm text-gray-500">No place matches “{query}”.</li>}
          </ul>
        </div>
      )}

      {active === "when" && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-8 z-50">
          <div className="grid md:grid-cols-2 gap-10 relative">
            <button type="button" aria-label="Previous month" onClick={() => setView(({ y, m }) => (m === 0 ? { y: y - 1, m: 11 } : { y, m: m - 1 }))} className="absolute -left-2 top-0 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"><svg width="16" height="16" viewBox="0 0 24 24"><use href="#i-chev-left"/></svg></button>
            <button type="button" aria-label="Next month" onClick={() => setView(({ y, m }) => (m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }))} className="absolute -right-2 top-0 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"><svg width="16" height="16" viewBox="0 0 24 24"><use href="#i-chev-right"/></svg></button>
            {[0, 1].map((offset) => {
              const m0 = view.m + offset;
              const y = view.y + Math.floor(m0 / 12);
              const m = m0 % 12;
              const firstDay = new Date(Date.UTC(y, m, 1)).getUTCDay();
              const daysIn = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
              return (
                <div key={offset} className={offset === 1 ? "hidden md:block" : ""}>
                  <p className="text-center text-sm font-semibold text-gray-900 mb-4">{MONTH_NAMES[m]} {y}</p>
                  <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i}>{d}</span>)}
                  </div>
                  <div className="grid grid-cols-7">
                    {Array.from({ length: firstDay }).map((_, i) => <span key={`b${i}`} />)}
                    {Array.from({ length: daysIn }).map((_, i) => {
                      const d = i + 1;
                      const day = iso(y, m, d);
                      const past = day < today;
                      const isStart = day === checkIn;
                      const isEnd = day === checkOut;
                      const inRange = checkIn && checkOut && day > checkIn && day < checkOut;
                      return (
                        <span key={day} className={`flex justify-center ${inRange ? "bg-gray-100" : ""} ${isStart && checkOut ? "bg-gradient-to-r from-transparent to-gray-100" : ""} ${isEnd ? "bg-gradient-to-l from-transparent to-gray-100" : ""}`}>
                          <button
                            type="button"
                            disabled={past}
                            onClick={() => pickDay(day)}
                            aria-label={day}
                            aria-pressed={isStart || isEnd}
                            className={`w-11 h-11 rounded-full text-sm flex items-center justify-center ${
                              isStart || isEnd ? "bg-brand text-white font-semibold" : past ? "text-gray-300 line-through cursor-not-allowed" : "text-gray-900 font-medium hover:border hover:border-gray-900"
                            }`}
                          >
                            {d}
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 text-sm">
            <span className="text-gray-500">{checkIn && !checkOut ? "Now choose a check-out date" : "Choose check-in, then check-out"}</span>
            <button type="button" onClick={() => { setCheckIn(""); setCheckOut(""); }} className="font-semibold underline text-gray-900">Clear dates</button>
          </div>
        </div>
      )}

      {active === "who" && (
        <div className="absolute right-0 top-[calc(100%+8px)] w-[400px] max-w-full bg-white rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-6 z-50">
          {[
            { label: "Adults", sub: "Ages 13 or above", value: adults, set: setAdults, max: 10 },
            { label: "Children", sub: "Ages 2 – 12", value: children, set: setChildren, max: 8 },
            { label: "Infants", sub: "Under 2", value: infants, set: setInfants, max: 5 },
          ].map((row, i) => (
            <div key={row.label} className={`flex items-center justify-between py-4 ${i ? "border-t border-gray-100" : ""}`}>
              <div>
                <p className="text-sm font-semibold text-gray-900">{row.label}</p>
                <p className="text-[13px] text-gray-500">{row.sub}</p>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" aria-label={`Fewer ${row.label.toLowerCase()}`} disabled={row.value <= 0} onClick={() => row.set(row.value - 1)} className="w-8 h-8 rounded-full border border-gray-400 text-lg leading-none text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed hover:border-gray-900">−</button>
                <span className="w-5 text-center text-sm">{row.value}</span>
                <button type="button" aria-label={`More ${row.label.toLowerCase()}`} disabled={row.value >= row.max} onClick={() => row.set(row.value + 1)} className="w-8 h-8 rounded-full border border-gray-400 text-lg leading-none text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed hover:border-gray-900">+</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
