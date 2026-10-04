"use client";

import Link from "next/link";
import { useState } from "react";
import { useCommandMenu } from "./CommandMenuContext";
import { useTheme } from "./ThemeContext";
import { Command, Menu, X, Sun, Moon } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openMenu } = useCommandMenu();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-[#0B0806]/85 backdrop-blur-md border-b border-[hsla(30,15%,85%,0.08)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Branding */}
          <Link href="/" className="flex items-center space-x-3 group">
            {/* Monogram */}
            <div className="h-8 w-8 bg-[#FCF1D0]/10 border border-[#FCF1D0]/30 flex items-center justify-center text-[#FCF1D0] font-mono font-bold text-xs rounded transition-transform group-hover:scale-105 shadow-[0_0_12px_rgba(252,241,208,0.15)]">
              AG
            </div>
            <div>
              <p className="text-[#FDFBF7] font-medium text-sm tracking-tight group-hover:text-[#FCF1D0] transition-colors">
                Ashmita Goyal
              </p>
              {/* Status indicator */}
              <div className="flex items-center space-x-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#78B887] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#78B887]"></span>
                </span>
                <span className="text-[#8C827A] text-[11px] font-mono tracking-wider">
                  NODE: ONLINE
                </span>
              </div>
            </div>
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className="text-xs font-mono tracking-wide text-[#C5BDB5] hover:text-[#FCF1D0] transition-colors"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              className="text-xs font-mono tracking-wide text-[#C5BDB5] hover:text-[#FCF1D0] transition-colors"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              className="text-xs font-mono tracking-wide text-[#C5BDB5] hover:text-[#FCF1D0] transition-colors"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              className="text-xs font-mono tracking-wide text-[#C5BDB5] hover:text-[#FCF1D0] transition-colors"
            >
              // 04. RESEARCH
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Theme Toggle Button (Light/Dark Switcher) */}
            <button
              onClick={toggleTheme}
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 text-[#C5BDB5] hover:border-[#FCF1D0]/40 hover:text-[#FCF1D0] transition-all cursor-pointer shadow-sm group"
              title={theme === "dark" ? "Switch to Warm Light Mode" : "Switch to Luxury Dark Mode"}
              aria-label="Toggle theme mode"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#D4B595] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#FCF1D0]" />
              ) : (
                <Moon className="h-4 w-4 text-[#8C6D46] transition-transform duration-300 group-hover:-rotate-12 group-hover:text-[#1A1512]" />
              )}
            </button>

            {/* Command Menu Shortcut Badge */}
            <button
              onClick={openMenu}
              type="button"
              className="flex h-9 items-center gap-2 rounded-lg border border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 px-3 text-[#C5BDB5] hover:border-[#FCF1D0]/40 hover:text-[#FCF1D0] transition-all cursor-pointer shadow-sm"
              aria-label="Open command menu"
            >
              <Command className="h-3.5 w-3.5 text-[#D4B595]" />
              <span className="hidden sm:inline text-xs font-mono">⌘K</span>
            </button>

            {/* Resume PDF Button - Warm Cream Luxury Accent */}
            <Link
              href="/Ashmita_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-[#FCF1D0] px-3.5 text-xs font-semibold text-[#0B0806] hover:bg-[#fff9e6] transition-all duration-200 shadow-[0_0_16px_rgba(252,241,208,0.25)]"
            >
              Resume PDF
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 text-[#FDFBF7] hover:bg-[#241E1A] hover:text-[#FCF1D0] transition-colors"
              aria-label="Open mobile menu"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[hsla(30,15%,85%,0.08)] space-y-2 animate-in fade-in duration-200">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#C5BDB5] hover:bg-[#1A1512] hover:text-[#FCF1D0] transition-colors font-mono"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#C5BDB5] hover:bg-[#1A1512] hover:text-[#FCF1D0] transition-colors font-mono"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#C5BDB5] hover:bg-[#1A1512] hover:text-[#FCF1D0] transition-colors font-mono"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#C5BDB5] hover:bg-[#1A1512] hover:text-[#FCF1D0] transition-colors font-mono"
            >
              // 04. RESEARCH
            </Link>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  toggleTheme();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[#1A1512] border border-[hsla(30,15%,85%,0.08)] text-xs font-mono text-[#C5BDB5] hover:text-[#FCF1D0]"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#D4B595]" /> Switch to Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#8C6D46]" /> Switch to Dark Mode
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  openMenu();
                }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[#1A1512] border border-[hsla(30,15%,85%,0.08)] text-xs font-mono text-[#FCF1D0]"
              >
                <Command className="h-3.5 w-3.5 text-[#D4B595]" /> Open ⌘K Menu
              </button>
              <Link
                href="/Ashmita_Goyal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-2 rounded-lg bg-[#FCF1D0] text-xs font-semibold text-[#0B0806] hover:bg-[#fff9e6] transition-colors shadow-[0_0_12px_rgba(252,241,208,0.2)]"
              >
                Download Resume (PDF)
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}