"use client";

import Link from "next/link";
import { useState } from "react";
import { useCommandMenu } from "./CommandMenuContext";
import { Command, Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openMenu } = useCommandMenu();

  return (
    <header className="sticky top-0 z-40 bg-[hsl(220,14%,10%)]/75 backdrop-blur-md border-b border-[hsla(0,0%,100%,0.08)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Branding */}
          <Link href="/" className="flex items-center space-x-3 group">
            {/* Monogram */}
            <div className="h-8 w-8 bg-[hsl(185,85%,55%)]/15 border border-[hsl(185,85%,55%)]/30 flex items-center justify-center text-[hsl(185,85%,55%)] font-mono font-bold text-xs rounded transition-transform group-hover:scale-105 shadow-[0_0_12px_rgba(34,211,238,0.15)]">
              AG
            </div>
            <div>
              <p className="text-[hsl(210,20%,98%)] font-medium text-sm tracking-tight group-hover:text-[hsl(185,85%,55%)] transition-colors">
                Ashmita Goyal
              </p>
              {/* Status indicator */}
              <div className="flex items-center space-x-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(142,71%,45%)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(142,71%,45%)]"></span>
                </span>
                <span className="text-[hsl(215,10%,45%)] text-[11px] font-mono tracking-wider">
                  NODE: ONLINE
                </span>
              </div>
            </div>
          </Link>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className="text-xs font-mono tracking-wide text-[hsl(210,20%,98%)]/70 hover:text-[hsl(185,85%,55%)] transition-colors"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              className="text-xs font-mono tracking-wide text-[hsl(210,20%,98%)]/70 hover:text-[hsl(185,85%,55%)] transition-colors"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              className="text-xs font-mono tracking-wide text-[hsl(210,20%,98%)]/70 hover:text-[hsl(185,85%,55%)] transition-colors"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              className="text-xs font-mono tracking-wide text-[hsl(210,20%,98%)]/70 hover:text-[hsl(185,85%,55%)] transition-colors"
            >
              // 04. RESEARCH
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center space-x-3">
            {/* Command Menu Shortcut Badge */}
            <button
              onClick={openMenu}
              type="button"
              className="flex h-9 items-center gap-2 rounded-lg border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,12%,14%)]/60 px-3 text-[hsl(215,12%,70%)] hover:border-[hsl(185,85%,55%)]/40 hover:text-[hsl(185,85%,55%)] transition-all cursor-pointer shadow-sm"
              aria-label="Open command menu"
            >
              <Command className="h-3.5 w-3.5 text-[hsl(185,85%,55%)]" />
              <span className="hidden sm:inline text-xs font-mono">⌘K</span>
            </button>

            {/* Resume PDF Button */}
            <Link
              href="/Ashmita_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-9 items-center justify-center rounded-lg border border-[hsl(185,85%,55%)]/30 bg-[hsl(185,85%,55%)]/10 px-3.5 text-xs font-medium text-[hsl(185,85%,55%)] hover:bg-[hsl(185,85%,55%)]/20 transition-all duration-200 shadow-[0_0_16px_rgba(34,211,238,0.15)]"
            >
              Resume PDF
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,12%,14%)]/60 text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,12%,14%)] hover:text-[hsl(185,85%,55%)] transition-colors"
              aria-label="Open mobile menu"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[hsla(0,0%,100%,0.08)] space-y-2 animate-in fade-in duration-200">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,12%,14%)] hover:text-[hsl(185,85%,55%)] transition-colors font-mono"
            >
              // 01. HOME
            </Link>
            <Link
              href="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,12%,14%)] hover:text-[hsl(185,85%,55%)] transition-colors font-mono"
            >
              // 02. PROJECTS
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,12%,14%)] hover:text-[hsl(185,85%,55%)] transition-colors font-mono"
            >
              // 03. ABOUT
            </Link>
            <Link
              href="/research"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,12%,14%)] hover:text-[hsl(185,85%,55%)] transition-colors font-mono"
            >
              // 04. RESEARCH
            </Link>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  openMenu();
                }}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-[hsl(220,12%,14%)] border border-[hsla(0,0%,100%,0.08)] text-xs font-mono text-[hsl(185,85%,55%)]"
              >
                <Command className="h-3.5 w-3.5 text-[hsl(185,85%,55%)]" /> Open ⌘K Menu
              </button>
              <Link
                href="/Ashmita_Goyal_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-2 rounded-lg border border-[hsl(185,85%,55%)]/30 bg-[hsl(185,85%,55%)]/10 text-xs font-medium text-[hsl(185,85%,55%)] hover:bg-[hsl(185,85%,55%)]/20 transition-colors"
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