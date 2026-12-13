"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { SUB_COUNTIES, SUB_COUNTY_META, getLocation, subCountyFromSlug } from "../lib/data";
import { CURRENCY_CODES, POPULAR, currencyName } from "../lib/currency";
import { useCurrency, useUser } from "../lib/prefs";
import SearchBar from "./SearchBar";

const PALETTES = [
  { key: "desert", label: "Desert Dusk", color: "#b4491a" },
  { key: "jade", label: "Jade Sea", color: "#0e6a64" },
  { key: "acacia", label: "Acacia", color: "#2e5b3a" },
] as const;

// Header rows shrink as the page scrolls, driven by one CSS variable (--k: 0 at the top, 1 after SQUEEZE px).
const SQUEEZE = 110;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [curOpen, setCurOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [curQuery, setCurQuery] = useState("");
  const [palette, setPalette] = useState<string>("jade");
  const [holder, setHolder] = useState(150);
  const [cur, setCur] = useCurrency();
  const [user, setUser] = useUser();
  const menuRef = useRef<HTMLDivElement>(null);
  const curRef = useRef<HTMLDivElement>(null);
  const acctRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const activeSub =
    (pathname.startsWith("/marsabit/") ? subCountyFromSlug(pathname.split("/")[2]) : undefined) ??
    (pathname.startsWith("/list") && !pathname.startsWith("/list-your") ? (SUB_COUNTIES.find((x) => x === params.get("sub")) ?? getLocation(params.get("loc"))?.subCounty) : undefined);

  // Measure the full-size header (k = 0) so the space it reserves never changes while it shrinks.
  const measure = useCallback(() => {
    const el = barRef.current;
    if (!el) return;
    const prev = el.style.getPropertyValue("--k");
    el.style.setProperty("--k", "0");
    const h = el.offsetHeight;
    el.style.setProperty("--k", prev || "0");
    setHolder(h);
    document.documentElement.style.setProperty("--hdr", `${el.offsetHeight}px`);
  }, []);

  useLayoutEffect(() => {
    measure();
    const t = setTimeout(measure, 400);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); };
  }, [measure, pathname]);

  useEffect(() => {
    const cur = document.documentElement.getAttribute("data-palette");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the palette applied before paint
    setPalette(cur === "desert" || cur === "acacia" ? cur : "jade");
  }, []);

  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const y = window.scrollY;
      el.style.setProperty("--k", Math.min(1, Math.max(0, y / SQUEEZE)).toFixed(3));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--p", max > 0 ? String(Math.min(1, y / max)) : "0");
      document.documentElement.style.setProperty("--hdr", `${el.offsetHeight}px`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);

  // Close popovers on outside click or Escape.
  useEffect(() => {
    if (!menuOpen && !curOpen && !acctOpen) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(t)) setMenuOpen(false);
      if (curRef.current && !curRef.current.contains(t)) setCurOpen(false);
      if (acctRef.current && !acctRef.current.contains(t)) setAcctOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); setCurOpen(false); setAcctOpen(false); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [menuOpen, curOpen, acctOpen]);

  function pickPalette(key: string) {
    setPalette(key);
    if (key === "jade") document.documentElement.removeAttribute("data-palette");
    else document.documentElement.setAttribute("data-palette", key);
    try { localStorage.setItem("chalbi.palette", key); } catch { /* storage unavailable */ }
  }

  const currencies = useMemo(() => {
    const q = curQuery.trim().toLowerCase();
    const rank = (c: string) => (c === cur ? -2 : POPULAR.includes(c) ? POPULAR.indexOf(c) - 1 : 1000);
    return CURRENCY_CODES
      .filter((c) => !q || c.toLowerCase().includes(q) || currencyName(c).toLowerCase().includes(q))
      .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  }, [curQuery, cur]);

  function signOut() {
    setUser(null);
    setAcctOpen(false);
    setMenuOpen(false);
    router.push("/");
  }

  const initial = user?.name.trim().charAt(0).toUpperCase() || "?";
  const first = user?.name.trim().split(/\s+/)[0] ?? "";

  return (
    <>
      <div className="print:hidden" style={{ height: holder }}>
        <div ref={barRef} className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur border-b border-line [--k:0] shadow-[0_8px_26px_rgba(20,30,28,calc(0.1*var(--k)))]">
          {/* Top bar */}
          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-5" style={{ height: "calc(68px - 16px * var(--k))" }}>
            <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Chalbi home">
              <Image
                src="/chalbi-logo.jpg"
                alt="Chalbi, Desert Extreme"
                width={900}
                height={532}
                priority
                className="logo-blend w-auto"
                style={{ height: "calc(52px - 15px * var(--k))" }}
              />
              <span className="hidden xl:block text-[12px] text-muted font-medium leading-tight max-w-[110px]" style={{ opacity: "calc(1 - var(--k))" }}>Travel that delivers care.</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1" aria-label="Main">
              <Link href="/stays" className="px-4 py-2 rounded-full text-sm font-medium hover:bg-soft transition">Stays</Link>
              <Link href="/impact" className="px-4 py-2 rounded-full text-sm font-medium hover:bg-soft transition">Our Impact</Link>
              <Link href="/list-your-property" className="px-4 py-2 rounded-full text-sm font-medium hover:bg-soft transition">List your property</Link>
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1.5" role="group" aria-label="Colour palette">
                <span className="hidden lg:block text-[12px] text-muted font-medium mr-1" style={{ opacity: "calc(1 - var(--k))" }}>Palette</span>
                {PALETTES.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => pickPalette(p.key)}
                    aria-label={p.label}
                    aria-pressed={palette === p.key}
                    title={p.label}
                    className={`w-5 h-5 rounded-full transition ${palette === p.key ? "ring-2 ring-offset-2 ring-ink" : "hover:scale-110"}`}
                    style={{ background: p.color }}
                  />
                ))}
              </div>

              <div className="relative" ref={curRef}>
                <button
                  onClick={() => setCurOpen((o) => !o)}
                  aria-haspopup="dialog"
                  aria-expanded={curOpen}
                  aria-label={`Currency: ${cur}. Change currency`}
                  className="flex items-center gap-1.5 rounded-full border border-line hover:border-brand px-3 text-sm font-semibold text-deep transition"
                  style={{ paddingBlock: "calc(8px - 3px * var(--k))" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
                  <span suppressHydrationWarning>{cur}</span>
                </button>
                {curOpen && (
                  <div role="dialog" aria-label="Choose your currency" className="absolute right-0 top-[calc(100%+8px)] w-[min(340px,calc(100vw-32px))] bg-white border border-line rounded-3xl shadow-[0_18px_50px_rgba(20,30,28,0.22)] p-4 z-50">
                    <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Currency</p>
                    <input
                      autoFocus
                      value={curQuery}
                      onChange={(e) => setCurQuery(e.target.value)}
                      placeholder="Search any currency, e.g. dollar"
                      aria-label="Search currencies"
                      className="w-full border border-line rounded-xl px-3 py-2.5 text-sm outline-none focus:border-brand mb-2"
                    />
                    <ul className="max-h-[300px] overflow-y-auto -mx-1">
                      {currencies.map((c) => (
                        <li key={c}>
                          <button
                            type="button"
                            onClick={() => { setCur(c); setCurOpen(false); setCurQuery(""); }}
                            aria-pressed={c === cur}
                            className={`w-full flex justify-between items-center gap-3 px-3 py-2 rounded-lg text-sm text-left hover:bg-soft ${c === cur ? "bg-soft font-semibold text-deep" : ""}`}
                          >
                            <span className="truncate"><b className="font-semibold">{c}</b> <span className="text-muted">{currencyName(c)}</span></span>
                            {c === cur && <span aria-hidden>✓</span>}
                          </button>
                        </li>
                      ))}
                      {currencies.length === 0 && <li className="px-3 py-4 text-sm text-muted">No currency matches “{curQuery}”.</li>}
                    </ul>
                    <p className="text-[12px] text-muted mt-3 leading-snug">Saved as your preferred currency. Prices are indicative; you pay in Kenya shillings (KES).</p>
                  </div>
                )}
              </div>

              {user ? (
                <div className="relative hidden sm:block" ref={acctRef}>
                  <button
                    onClick={() => setAcctOpen((o) => !o)}
                    aria-haspopup="menu"
                    aria-expanded={acctOpen}
                    className="flex items-center gap-2 rounded-full border border-line hover:border-brand p-1 pr-3 text-sm font-semibold text-deep transition"
                  >
                    <span className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-sm">{initial}</span>
                    <span className="max-w-[90px] truncate" suppressHydrationWarning>{first}</span>
                  </button>
                  {acctOpen && (
                    <div role="menu" className="absolute right-0 top-[calc(100%+8px)] w-56 bg-white border border-line rounded-2xl shadow-xl py-2 text-sm z-50">
                      <p className="px-4 py-2 text-xs text-muted truncate" suppressHydrationWarning>{user.email}</p>
                      <Link href="/favorites" role="menuitem" onClick={() => setAcctOpen(false)} className="block px-4 py-2.5 hover:bg-soft">Saved stays</Link>
                      <button role="menuitem" onClick={signOut} className="block w-full text-left px-4 py-2.5 hover:bg-soft">Sign out</button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/signin" className="hidden sm:block text-sm font-semibold text-deep border border-brand rounded-lg px-4 hover:bg-soft transition" style={{ paddingBlock: "calc(10px - 3px * var(--k))" }}>Sign in</Link>
              )}

              <div className="relative md:hidden" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Main menu"
                  className="flex items-center gap-2 border border-line rounded-full p-1 pl-3 hover:shadow-md transition"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24"><use href="#i-menu" /></svg>
                  <span className="w-8 h-8 bg-brand rounded-full flex items-center justify-center text-white text-sm font-semibold" suppressHydrationWarning>
                    {user ? initial : <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-user" /></svg>}
                  </span>
                </button>
                {menuOpen && (
                  <div role="menu" className="absolute right-0 top-[calc(100%+8px)] w-64 bg-white border border-line rounded-2xl shadow-xl py-2 text-sm z-50">
                    {user ? (
                      <button role="menuitem" onClick={signOut} className="block w-full text-left px-4 py-2.5 font-semibold hover:bg-soft">Sign out</button>
                    ) : (
                      <Link href="/signin" role="menuitem" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 font-semibold hover:bg-soft">Sign in</Link>
                    )}
                    <div className="my-2 border-t border-line" />
                    {[
                      { href: "/favorites", label: "Saved stays" },
                      { href: "/stays", label: "Stays" },
                      { href: "/marsabit", label: "Marsabit County" },
                      { href: "/impact", label: "Our Impact" },
                      { href: "/list-your-property", label: "List your property" },
                    ].map((item) => (
                      <Link key={item.href} href={item.href} role="menuitem" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 hover:bg-soft">{item.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Search pill, always visible */}
          <div className="flex justify-center px-4 sm:px-6" style={{ paddingBottom: "calc(12px - 6px * var(--k))" }}>
            <SearchBar key={params.toString()} />
          </div>

          <div className="h-[3px] bg-transparent"><div className="h-full bg-accent origin-left" style={{ transform: "scaleX(var(--p, 0))" }} /></div>
        </div>
      </div>

      {/* Sub-county strip, scrolls away with the page */}
      <div className="print:hidden border-b border-line bg-white">
        <div className="max-w-[1500px] mx-auto px-6 flex justify-start sm:justify-center gap-10 overflow-x-auto no-scrollbar pt-4 pb-2">
          {SUB_COUNTIES.map((name) => {
            const meta = SUB_COUNTY_META[name];
            const active = activeSub === name;
            return (
              <Link
                key={name}
                href={`/marsabit/${meta.slug}`}
                aria-current={active ? "true" : undefined}
                className={`flex flex-col items-center gap-2 pb-2 border-b-2 transition-colors shrink-0 ${
                  active ? "border-brand text-deep font-semibold" : "border-transparent text-muted hover:text-deep font-medium"
                }`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" className={active ? "text-brand" : "opacity-70"}><use href={meta.icon} /></svg>
                <span className="text-[12px] whitespace-nowrap">{name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
