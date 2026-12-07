"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { CATEGORIES, categoryHref } from "../lib/data";

export default function Header() {
  const [isCompact, setIsCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const params = useSearchParams();
  const activeCategory =
    CATEGORIES.find((c) => c.kind === "sub" && c.value === params.get("sub"))?.name ??
    CATEGORIES.find((c) => c.kind === "type" && c.value === params.get("type"))?.name ??
    "All";

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 transition-all duration-300">
      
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
          <button className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" className="text-gray-900"><use href="#i-globe"/></svg>
          </button>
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
                  { href: "/", label: "Stays" },
                  { href: "/marsabit", label: "Marsabit County" },
                  { href: "/impact", label: "Our Impact" },
                  { href: "/list-your-property", label: "List your property" },
                ].map((item, i) => (
                  <div key={item.href}>
                    {i === 1 && <div className="my-2 border-t border-gray-200" />}
                    {i === 4 && <div className="my-2 border-t border-gray-200" />}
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
        <Link 
          href="/list" 
          className={`flex items-center bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer ${
            isCompact ? "w-full max-w-[560px] h-[48px] pl-2" : "w-full max-w-[860px] h-[66px] pl-2"
          }`}
        >
          <div className={`flex-1 border-r border-gray-200 transition-all ${isCompact ? "px-4 py-0 flex flex-row items-center justify-center h-10" : "px-6 py-2"}`}>
            {!isCompact && <span className="block text-xs font-semibold text-gray-900">Where</span>}
            <span className={`block text-gray-500 truncate ${isCompact ? "text-[13px] font-medium text-gray-900" : "text-sm"}`}>
              {isCompact ? "Anywhere" : "Search destinations"}
            </span>
          </div>
          
          <div className={`flex-1 border-r border-gray-200 hidden sm:flex transition-all ${isCompact ? "px-4 py-0 flex-row items-center justify-center h-10" : "px-6 py-2 flex-col justify-center"}`}>
            {!isCompact && <span className="block text-xs font-semibold text-gray-900">Check in</span>}
            <span className={`block text-gray-500 ${isCompact ? "text-[13px] font-medium text-gray-900" : "text-sm"}`}>
              {isCompact ? "Any week" : "Add dates"}
            </span>
          </div>
          
          <div className={`flex-1 border-r border-gray-200 hidden sm:flex transition-all ${isCompact ? "px-4 py-0 flex-row items-center justify-center h-10" : "px-6 py-2 flex-col justify-center"}`}>
            {!isCompact && <span className="block text-xs font-semibold text-gray-900">Check out</span>}
            <span className={`block text-gray-500 ${isCompact ? "text-[13px] font-medium text-gray-900" : "text-sm"}`}>
              {isCompact ? "Add dates" : "Add dates"}
            </span>
          </div>
          
          <div className={`flex-[1.2] flex justify-between items-center transition-all ${isCompact ? "px-4 h-10" : "px-6 py-2"}`}>
            <div className={`hidden sm:flex flex-col ${isCompact ? "justify-center" : ""}`}>
              {!isCompact && <span className="block text-xs font-semibold text-gray-900">Who</span>}
              <span className={`block text-gray-500 ${isCompact ? "text-[13px] font-medium text-gray-900" : "text-sm"}`}>
                {isCompact ? "Add guests" : "Add guests"}
              </span>
            </div>
            <div className={`bg-[#ff385c] rounded-full flex items-center justify-center text-white shrink-0 ml-auto sm:ml-0 transition-all ${isCompact ? "w-8 h-8" : "w-12 h-12"}`}>
              <svg width={isCompact ? "14" : "20"} height={isCompact ? "14" : "20"} viewBox="0 0 24 24"><use href="#i-search"/></svg>
            </div>
          </div>
        </Link>
      </div>

      {/* Category Pills Strip */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 flex gap-8 overflow-x-auto no-scrollbar pt-4 pb-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={categoryHref(cat)}
              aria-current={activeCategory === cat.name ? "true" : undefined}
              className={`flex flex-col items-center gap-2 pb-2 border-b-2 transition-colors shrink-0 ${
                activeCategory === cat.name 
                  ? "border-gray-900 text-gray-900 font-semibold" 
                  : "border-transparent text-gray-500 hover:text-gray-800 font-medium"
              }`}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" className={activeCategory === cat.name ? "opacity-100" : "opacity-70"}>
                <use href={cat.icon} />
              </svg>
              <span className="text-[12px] whitespace-nowrap">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
      
    </header>
  );
}