"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { SUB_COUNTIES, SUB_COUNTY_META, getLocation, subCountyFromSlug } from "../lib/data";
import SearchBar from "./SearchBar";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return m && d ? `${d} ${MONTHS[m - 1]}` : "";
}

export default function Header() {
  const [isCompact, setIsCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const params = useSearchParams();
  const pathname = usePathname();
  // Highlight the sub-county being viewed, either its location page or a list inside it.
  const activeSub =
    (pathname.startsWith("/marsabit/") ? subCountyFromSlug(pathname.split("/")[2]) : undefined) ??
    (pathname.startsWith("/list") ? (SUB_COUNTIES.find((x) => x === params.get("sub")) ?? getLocation(params.get("loc"))?.subCounty) : undefined);

  // Current search, so the bar reflects what the list page is showing.
  const qSub = getLocation(params.get("loc"))?.name ?? params.get("sub") ?? "";
  const qIn = params.get("in") ?? "";
  const qOut = params.get("out") ?? "";
  const qGuests = params.get("guests") ?? "";

  // Close the menu or the language popover on outside click or Escape.
  useEffect(() => {
    if (!menuOpen && !langOpen) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(t)) setMenuOpen(false);
      if (langRef.current && !langRef.current.contains(t)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, langOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="print:hidden sticky top-0 z-50 bg-white border-b border-gray-200 transition-all duration-300">
      
      {/* Top Bar */}
      <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <svg className="w-[30px] h-[30px]" viewBox="0 0 32 32">
            <path d="M16 28.5S4.5 21 4.5 12.2C4.5 8 7.8 4.5 11.7 4.5c1.8 0 3.4.9 4.3 2.3.9-1.4 2.5-2.3 4.3-2.3 3.9 0 7.2 3.5 7.2 7.7C27.5 21 16 28.5 16 28.5Z" fill="#ff385c"/>
          </svg>
          <div className="hidden sm:block">
            <span className="block text-[20px] font-bold text-[#ff385c] leading-none tracking-tight">Chalbi</span>
            <span className="block text-[10px] font-medium text-gray-500 mt-1">Travel that delivers care.</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link href="/" className="px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-100 transition">Stays</Link>
          <Link href="/impact" className="px-4 py-2.5 rounded-full text-sm font-medium text-gray-500 hover:bg-gray-100 transition">Our Impact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/list-your-property" className="hidden md:block text-sm font-medium px-3 py-2.5 rounded-full hover:bg-gray-100 transition">List your property</Link>
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              aria-label="Language and currency"
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" className="text-gray-900"><use href="#i-globe"/></svg>
            </button>
            {langOpen && (
              <div role="menu" className="absolute right-0 top-[calc(100%+8px)] w-64 bg-white border border-gray-200 rounded-2xl shadow-xl p-4 text-sm z-50">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Language</p>
                <button role="menuitemradio" aria-checked="true" onClick={() => setLangOpen(false)} className="w-full flex justify-between items-center px-3 py-2 rounded-lg bg-gray-100 font-semibold">English <span aria-hidden>✓</span></button>
                <button role="menuitemradio" aria-checked="false" disabled className="w-full flex justify-between items-center px-3 py-2 rounded-lg text-gray-400 cursor-not-allowed">Kiswahili <span className="text-[11px]">Coming soon</span></button>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4 mb-2">Currency</p>
                <button role="menuitemradio" aria-checked="true" onClick={() => setLangOpen(false)} className="w-full flex justify-between items-center px-3 py-2 rounded-lg bg-gray-100 font-semibold">KES · Kenyan shilling <span aria-hidden>✓</span></button>
                <button role="menuitemradio" aria-checked="false" disabled className="w-full flex justify-between items-center px-3 py-2 rounded-lg text-gray-400 cursor-not-allowed">USD <span className="text-[11px]">Coming soon</span></button>
              </div>
            )}
          </div>
          <Link href="/signin" className="text-sm font-semibold px-3 py-2.5 rounded-full hover:bg-gray-100 transition">Sign in</Link>
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Main menu"
              className="flex items-center gap-2 border border-gray-300 rounded-full p-1 pl-3 hover:shadow-md transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" className="text-gray-900"><use href="#i-menu"/></svg>
              <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white">
                <svg width="18" height="18" viewBox="0 0 24 24"><use href="#i-user"/></svg>
              </div>
            </button>
            {menuOpen && (
              <div role="menu" className="absolute right-0 top-[calc(100%+8px)] w-64 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 text-sm z-50">
                {[
                  { href: "/signin", label: "Sign in", bold: true },
                  { href: "/favorites", label: "Saved stays", divider: true },
                  { href: "/", label: "Stays" },
                  { href: "/marsabit", label: "Marsabit County" },
                  { href: "/impact", label: "Our Impact", divider: true },
                  { href: "/list-your-property", label: "List your property" },
                ].map((item, i, all) => (
                  <div key={item.href}>
                    {i > 0 && all[i - 1].divider && <div className="my-2 border-t border-gray-200" />}
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className={`block px-4 py-2.5 hover:bg-gray-100 ${item.bold ? "font-semibold" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Shrinking Search Bar */}
      <div className="flex justify-center pb-4 px-6 transition-all duration-300">
        {isCompact ? (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Edit search"
            className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-[560px] h-[48px] pl-2 text-left"
          >
            <span className="flex-1 px-4 text-[13px] font-medium text-gray-900 border-r border-gray-200 truncate">{qSub || "Anywhere"}</span>
            <span className="flex-1 px-4 text-[13px] font-medium text-gray-900 border-r border-gray-200 truncate hidden sm:block">
              {qIn ? `${shortDate(qIn)}${qOut ? ` – ${shortDate(qOut)}` : ""}` : "Any week"}
            </span>
            <span className="flex-1 px-4 text-[13px] font-medium text-gray-900 truncate hidden sm:block">{qGuests ? `${qGuests} guest${qGuests === "1" ? "" : "s"}` : "Add guests"}</span>
            <span className="w-8 h-8 mr-2 bg-[#ff385c] rounded-full flex items-center justify-center text-white shrink-0">
              <svg width="14" height="14" viewBox="0 0 24 24"><use href="#i-search"/></svg>
            </span>
          </button>
        ) : (
          <SearchBar key={params.toString()} />
        )}
      </div>

      {/* Sub-county strip */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 flex justify-start sm:justify-center gap-10 overflow-x-auto no-scrollbar pt-4 pb-2">
          {SUB_COUNTIES.map((name) => {
            const meta = SUB_COUNTY_META[name];
            const active = activeSub === name;
            return (
              <Link
                key={name}
                href={`/marsabit/${meta.slug}`}
                aria-current={active ? "true" : undefined}
                className={`flex flex-col items-center gap-2 pb-2 border-b-2 transition-colors shrink-0 ${
                  active ? "border-gray-900 text-gray-900 font-semibold" : "border-transparent text-gray-500 hover:text-gray-800 font-medium"
                }`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" className={active ? "opacity-100" : "opacity-70"}><use href={meta.icon} /></svg>
                <span className="text-[12px] whitespace-nowrap">{name}</span>
              </Link>
            );
          })}
        </div>
      </div>

    </header>
  );
}