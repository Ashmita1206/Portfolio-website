"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[hsl(220,14%,10%)]/70 backdrop-blur-md border-b border-[hsla(0,0%,100%,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Branding */}
          <div className="flex items-center space-x-3">
            {/* Monogram */}
            <div className="h-8 w-8 bg-[hsl(142,71%,45%)]/20 flex items-center justify-center text-[hsl(142,71%,45%)] font-bold text-sm rounded">
              AG
            </div>
            <div>
              <p className="text-[hsl(210,20%,98%)] font-medium">Ashmita Goyal</p>
              {/* Status indicator */}
              <div className="flex items-center space-x-2 mt-1">
                <div className="h-2 w-2 bg-[hsl(142,71%,45%)] rounded-full animate-pulse"></div>
                <span className="text-[hsl(215,10%,45%)] text-xs">Live</span>
              </div>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-[hsl(210,20%,98%)]/70 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Home
            </Link>
            <Link href="/projects" className="text-[hsl(210,20%,98%)]/70 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Projects
            </Link>
            <Link href="/about" className="text-[hsl(210,20%,98%)]/70 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              About
            </Link>
            <Link href="/research" className="text-[hsl(210,20%,98%)]/70 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Research
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4">
            {/* Command Menu Shortcut Badge */}
            <button
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,14%,10%)]/50 text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,14%,10%)]/70 transition-colors duration-200"
              aria-label="Open command menu"
            >
              <span className="text-[hsl(210,20%,98%)] text-xs font-mono">⌘K</span>
            </button>

            {/* Resume PDF Button */}
            <Link
              href="/Ashmita_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 px-4 items-center justify-center rounded-md border border-transparent bg-[hsl(185,85%,55%)]/20 px-3 py-1.5 text-sm font-medium text-[hsl(185,85%,55%)] hover:bg-[hsl(185,85%,55%)]/30 transition-colors duration-200"
            >
              Resume PDF
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-md border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,14%,10%)]/50 text-[hsl(210,20%,98%)]/80 hover:bg-[hsl(220,14%,10%)]/70 transition-colors duration-200"
            aria-label="Open mobile menu"
          >
            <span className="text-[hsl(210,20%,98%)]">☰</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <Link href="/" className="block px-3 py-2 rounded-md text-[hsl(210,20%,98%)]/70 hover:bg-[hsl(220,14%,10%)]/50 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Home
            </Link>
            <Link href="/projects" className="block px-3 py-2 rounded-md text-[hsl(210,20%,98%)]/70 hover:bg-[hsl(220,14%,10%)]/50 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Projects
            </Link>
            <Link href="/about" className="block px-3 py-2 rounded-md text-[hsl(210,20%,98%)]/70 hover:bg-[hsl(220,14%,10%)]/50 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              About
            </Link>
            <Link href="/research" className="block px-3 py-2 rounded-md text-[hsl(210,20%,98%)]/70 hover:bg-[hsl(220,14%,10%)]/50 hover:text-[hsl(210,20%,98%)] transition-colors duration-200">
              Research
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}