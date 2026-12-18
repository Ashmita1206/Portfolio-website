"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/content/portfolio";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 pt-4 pb-2 sm:pt-5 sm:pb-3 pointer-events-none">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="pointer-events-auto text-[14.5px] font-semibold tracking-[-0.015em] text-[#241D1B] hover:text-[#8A4E57] transition-colors"
          >
            {portfolioData.name.full}
          </a>

          {/* Desktop & Tablet Minimal Pill Nav */}
          <nav
            aria-label="Primary"
            className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#FFFDF9]/88 backdrop-blur-md border border-[#C9AA7A]/35 shadow-[0_10px_28px_-12px_rgba(72,48,42,0.12)]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#5E534F] hover:text-[#241D1B] hover:bg-[#F4EDE3] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-4 py-1.5 rounded-full text-[13px] font-medium bg-[#A66770] text-[#FFFDF9] hover:bg-[#8A4E57] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="pointer-events-auto md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFDF9]/92 backdrop-blur-md border border-[#C9AA7A]/40 text-[13px] font-semibold text-[#241D1B] shadow-[0_8px_22px_-10px_rgba(72,48,42,0.14)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="pointer-events-auto md:hidden mt-3 p-3 rounded-[1.5rem] bg-[#FFFDF9]/96 backdrop-blur-lg border border-[#C9AA7A]/40 shadow-[0_18px_40px_-14px_rgba(72,48,42,0.18)] flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#5E534F] hover:text-[#241D1B] hover:bg-[#F4EDE3] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-center bg-[#A66770] text-[#FFFDF9] hover:bg-[#8A4E57] transition-colors"
            >
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
