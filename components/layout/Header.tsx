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
    <header className="sticky top-0 z-40 bg-[#120E0D]/85 backdrop-blur-md border-b border-[hsla(20,20%,85%,0.08)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Branding */}
          <Link href="/" className="flex items-center space-x-3 group">
            {/* Monogram */}
            <div className="h-8 w-8 bg-[#C98CA2]/15 border border-[#C98CA2]/35 flex items-center justify-center text-[#C98CA2] font-mono font-bold text-xs rounded transition-transform group-hover:scale-105 shadow-[0_0_12px_rgba(201,140,162,0.2)]">
              AG
            </div>
            <div>
              <p className="text-[#FDFBF7] font-medium text-sm tracking-tight group-hover:text-[#C98CA2] transition-colors">
                Ashmita Goyal
              </p>
              {/* Status indicator */}
              <div className="flex items-center space-x-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#78B887] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#78B887]"></span>
                </span>
                <span className="text-[#9E8F8B] text-[11px] font-mono tracking-wider">
                  NODE: ONLINE
                </span>
              </div>
            </div>
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className="text-xs font-mono tracking-wide text-[#D0C5C0] hover:text-[#C98CA2] transition-all duration-300 hover:translate-y-[-1px]"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              className="text-xs font-mono tracking-wide text-[#D0C5C0] hover:text-[#C98CA2] transition-all duration-300 hover:translate-y-[-1px]"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              className="text-xs font-mono tracking-wide text-[#D0C5C0] hover:text-[#C98CA2] transition-all duration-300 hover:translate-y-[-1px]"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              className="text-xs font-mono tracking-wide text-[#D0C5C0] hover:text-[#C98CA2] transition-all duration-300 hover:translate-y-[-1px]"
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
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[hsla(20,20%,85%,0.08)] bg-[#1E1716]/90 text-[#D0C5C0] hover:border-[#C98CA2]/40 hover:text-[#C98CA2] transition-all duration-200 hover:translate-y-[-1px] cursor-pointer shadow-sm group"
              title={theme === "dark" ? "Switch to Crisp Off-White & Dusty Rose Light Mode" : "Switch to Luxury Espresso Dark Mode"}
              aria-label="Toggle theme mode"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#C98CA2] transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#FCFBF9]" />
              ) : (
                <Moon className="h-4 w-4 text-[#B85B78] transition-transform duration-300 group-hover:-rotate-12 group-hover:text-[#1A1412]" />
              )}
            </button>

            {/* Command Menu Shortcut Badge */}
            <button
              onClick={openMenu}
              type="button"
              className="flex h-9 items-center gap-2 rounded-lg border border-[hsla(20,20%,85%,0.08)] bg-[#1E1716]/90 px-3 text-[#D0C5C0] hover:border-[#C98CA2]/40 hover:text-[#C98CA2] transition-all duration-200 hover:translate-y-[-1px] cursor-pointer shadow-sm"
              aria-label="Open command menu"
            >
              <Command className="h-3.5 w-3.5 text-[#C98CA2]" />
              <span className="hidden sm:inline text-xs font-mono">⌘K</span>
            </button>

            {/* Resume PDF Button - Dusty Rose Luxury Accent */}
            <Link
              href="/Ashmita_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-[#C98CA2] px-3.5 text-xs font-semibold text-[#120E0D] hover:bg-[#d69fb2] transition-all duration-200 hover:translate-y-[-1px] shadow-[0_0_16px_rgba(201,140,162,0.3)]"
            >
              Resume PDF
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[hsla(20,20%,85%,0.08)] bg-[#1E1716]/90 text-[#FDFBF7] hover:bg-[#2A2120] hover:text-[#C98CA2] transition-all duration-200"
              aria-label="Open mobile menu"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[hsla(340,20%,80%,0.1)] space-y-2 animate-in fade-in slide-in-from-top-3 duration-300 ease-out transition-all">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#D0C5C0] hover:bg-[#1E1716] hover:text-[#C98CA2] transition-all duration-200 hover:translate-x-1 font-mono"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#D0C5C0] hover:bg-[#1E1716] hover:text-[#C98CA2] transition-all duration-200 hover:translate-x-1 font-mono"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#D0C5C0] hover:bg-[#1E1716] hover:text-[#C98CA2] transition-all duration-200 hover:translate-x-1 font-mono"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[#D0C5C0] hover:bg-[#1E1716] hover:text-[#C98CA2] transition-all duration-200 hover:translate-x-1 font-mono"
            >
              // 04. RESEARCH
            </Link>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  toggleTheme();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[#1E1716] border border-[hsla(340,20%,80%,0.1)] text-xs font-mono text-[#D0C5C0] hover:text-[#C98CA2] transition-all duration-200 hover:translate-y-[-1px]"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#C98CA2]" /> Switch to Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#B85B78]" /> Switch to Dark Mode
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  openMenu();
                }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[#1E1716] border border-[hsla(340,20%,80%,0.1)] text-xs font-mono text-[#C98CA2] transition-all duration-200 hover:translate-y-[-1px]"
              >
                <Command className="h-3.5 w-3.5 text-[#C98CA2]" /> Open ⌘K Menu
              </button>
              <Link
                href="/Ashmita_Goyal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-2 rounded-lg bg-[#C98CA2] text-xs font-semibold text-[#120E0D] hover:bg-[#d69db1] transition-all duration-200 shadow-[0_0_12px_rgba(201,140,162,0.3)] hover:translate-y-[-1px]"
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