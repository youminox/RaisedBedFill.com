"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-40">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#112119]">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1d6b42] text-sm font-black text-white shadow-xs">
            RB
          </span>
          <span>
            RaisedBed<span className="text-[#1d6b42]">Fill</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[#26362e] lg:flex" aria-label="Main navigation">
          <Link href="/#calculator" className="hover:text-[#1d6b42] transition-colors">
            Soil Calculator
          </Link>
          <Link href="/category/raised-garden-beds/" className="hover:text-[#1d6b42] transition-colors">
            Garden Beds
          </Link>
          <Link href="/category/soil-and-amendments/" className="hover:text-[#1d6b42] transition-colors">
            Soil &amp; Mixes
          </Link>
          <Link href="/category/drip-irrigation/" className="hover:text-[#1d6b42] transition-colors">
            Drip Irrigation
          </Link>
          <Link href="/category/netting-and-protection/" className="hover:text-[#1d6b42] transition-colors">
            Pest Netting
          </Link>
          <Link href="/guides/" className="hover:text-[#1d6b42] transition-colors">
            All Guides
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#calculator" className="btn btn-primary shine hidden !px-4 !py-2 text-xs sm:inline-flex">
            Calculate Soil
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dbe5dc] bg-white text-[#112119] lg:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#dbe5dc] bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold text-[#112119]">
            <Link href="/#calculator" onClick={() => setOpen(false)} className="text-[#1d6b42]">
              Soil Volume &amp; Cost Calculator
            </Link>
            {Object.values(CLUSTERS).map((c) => (
              <Link key={c.id} href={`/category/${c.id}/`} onClick={() => setOpen(false)}>
                {c.name}
              </Link>
            ))}
            <Link href="/guides/" onClick={() => setOpen(false)}>
              Browse All 1,300 Guides
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
