"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/content/portfolio";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Explore", href: "#explore" },
  { label: "Achievements", href: "#achievements" },
  { label: "Leadership", href: "#leadership" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2] border-b border-[#C9AA7A]/28 shadow-[0_8px_24px_-16px_rgba(72,48,42,0.14)] py-3 sm:py-3.5">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <a
            href="#home"
            className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#241D1B] hover:text-[#8A4E57] transition-colors shrink-0"
          >
            {portfolioData.name.full}
          </a>

          {/* Desktop & Tablet Pill Nav inside Solid Sticky Header */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[#FFFDF9]/95 border border-[#C9AA7A]/35 shadow-[0_8px_22px_-12px_rgba(72,48,42,0.1)]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 lg:px-3.5 py-1.5 rounded-full text-[12.5px] lg:text-[13px] font-medium text-[#5E534F] hover:text-[#241D1B] hover:bg-[#F4EDE3] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-3.5 lg:px-4 py-1.5 rounded-full text-[12.5px] lg:text-[13px] font-medium bg-[#A66770] text-[#FFFDF9] hover:bg-[#8A4E57] transition-colors whitespace-nowrap"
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
            className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/40 text-[13px] font-semibold text-[#241D1B] shadow-[0_6px_18px_-10px_rgba(72,48,42,0.14)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{mobileOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden mt-3 p-3 rounded-[1.5rem] bg-[#FFFDF9] border border-[#C9AA7A]/40 shadow-[0_18px_40px_-14px_rgba(72,48,42,0.18)] flex flex-col gap-1"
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
