import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RemindBand from "@/components/RemindBand";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

// Applies the saved palette before first paint so the page never flashes the default colours.
const PALETTE_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("anim")}catch(e){}try{var p=localStorage.getItem("chalbi.palette");if(p==="desert"||p==="acacia")document.documentElement.setAttribute("data-palette",p)}catch(e){}`;

export const metadata: Metadata = {
  title: "Chalbi — Travel that delivers care",
  description: "Stays across Marsabit County, listed in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: PALETTE_SCRIPT }} /></head>
      <body suppressHydrationWarning className={`${inter.variable} ${fraunces.variable} font-sans antialiased bg-white text-ink min-h-screen flex flex-col`}>
        
        {/* GLOBAL SVG ICON SPRITE */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="m20 20-3.6-3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.3S4.8 15.8 4.8 10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.2 2.8c0 5.6-7.2 10.1-7.2 10.1Z" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-heart-fill" viewBox="0 0 24 24"><path d="M12 20.3S4.8 15.8 4.8 10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.2 2.8c0 5.6-7.2 10.1-7.2 10.1Z" fill="currentColor" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z" fill="currentColor"/></symbol>
          <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M12 3c2.5 2.4 3.8 5.5 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.5-3.8-9S9.5 5.4 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-bookmark" viewBox="0 0 24 24"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.6L5.5 21V4.5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></symbol>
          <symbol id="i-bookmark-fill" viewBox="0 0 24 24"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.6L5.5 21V4.5a1 1 0 0 1 1-1Z" fill="currentColor" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></symbol>
          <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M4.5 20c.6-3.6 3.7-5.5 7.5-5.5s6.9 1.9 7.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M4.5 19.5h15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-chev-left" viewBox="0 0 24 24"><path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-chev-right" viewBox="0 0 24 24"><path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-mountain" viewBox="0 0 24 24"><path d="M2.5 19 9 7l3.4 5.8L14.5 10l7 9Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-palm" viewBox="0 0 24 24"><path d="M12 21V11M12 11c-2.6-2.2-5-2-6.6 0M12 11c2.6-2.2 5-2 6.6 0M12 11c-1.4-3-.8-5.4 1-7M12 11c1.4-3 .8-5.4-1-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-dune" viewBox="0 0 24 24"><path d="M2.5 18c3.6 0 5.2-4 8.3-4 3 0 4.7 4 10.7 4" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M14.5 12.6c1.7-1 3.1-.7 4.3.4" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-camel" viewBox="0 0 24 24"><path d="M3 16.6c0-1.9 1.5-3.4 3.4-3.4h.8c.5 0 1-.2 1.3-.6l1.6-2.3M10.1 10.3c.4-.6 1.1-1 1.9-1 .9 0 1.6.4 1.9 1.1.3.6.9 1 1.6 1h.6c1.9 0 3.4 1.5 3.4 3.4M19.5 14.8c0-1.1.5-1.9 1.2-2.5M3.5 16.6V20M7.2 16.6V20M15.2 16.6V20M19.2 16.6V20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3.5c3 3.4 5 6.1 5 8.6a5 5 0 0 1-10 0c0-2.5 2-5.2 5-8.6Z" fill="none" stroke="currentColor" strokeWidth="1.7"/></symbol>
          <symbol id="i-house" viewBox="0 0 24 24"><path d="M3.5 11 12 3.5 20.5 11M5.5 9.8V20h13V9.8M10 20v-5.5h4V20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 21c3.6 0 5.8-2.4 5.8-5.6 0-3.6-2.8-5.4-3.8-9.4-1 2.8-2.8 3.9-2.8 6.4-1-.8-1.6-1.8-2-3-1 1.8-3 3.6-3 6 0 3.2 2.2 5.6 5.8 5.6Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-bed" viewBox="0 0 24 24"><path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 10V7.5h5V10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-building" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-cabin" viewBox="0 0 24 24"><path d="m3.5 20 8.5-14 8.5 14ZM9 20v-4.5h6V20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></symbol>
          <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
          <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M3 19c.5-3 3-4.7 6-4.7s5.5 1.7 6 4.7M16 6.2a3 3 0 0 1 0 5.6M17.5 14.6c2 .5 3.3 2 3.7 4.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></symbol>
        </svg>

        <Suspense fallback={<div className="h-[150px] border-b border-line" />}>
          <Header />
        </Suspense>
        <main className="flex-grow">
          {children}
        </main>
        {/* Bait link only crawlers follow; /admin-chalbi is a logged canary and is disallowed in robots.txt. */}
        <a href="/admin-chalbi" rel="nofollow" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>Admin</a>
        <RemindBand />
        <Footer />

      </body>
    </html>
  );
}