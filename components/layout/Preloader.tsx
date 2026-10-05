"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const isExitingRef = useRef(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      if (containerRef.current) {
        containerRef.current.style.display = "none";
      }
      setIsDone(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        if (containerRef.current) {
          containerRef.current.style.display = "none";
        }
        setIsDone(true);
      },
    });

    // 1. Content fade & soft scale
    tl.to(contentRef.current, {
      opacity: 0,
      scale: 1.04,
      y: -10,
      duration: 0.28,
      ease: "power2.in",
    })
    // 2. Sliding panels opening vertically
    .to(
      topPanelRef.current,
      {
        yPercent: -100,
        duration: 0.85,
        ease: "power4.inOut",
      },
      "-=0.05"
    )
    .to(
      bottomPanelRef.current,
      {
        yPercent: 100,
        duration: 0.85,
        ease: "power4.inOut",
      },
      "<"
    )
    // 3. Elite entrance scale-up effect for hero section
    .fromTo(
      "main",
      {
        scale: 0.96,
        opacity: 0.85,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "scale,opacity",
      },
      "<+=0.1"
    );
  };

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";

    // Animate content entrance (without any auto-dismiss timer)
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, scale: 0.94, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  if (isDone || !mounted) return null;

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Click or press Enter to enter portfolio"
      onClick={handleEnter}
      className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden cursor-pointer focus:outline-none"
    >
      {/* Top Sliding Split Panel */}
      <div
        ref={topPanelRef}
        className="absolute top-0 left-0 w-full h-[51%] preloader-curtain"
      />

      {/* Bottom Sliding Split Panel */}
      <div
        ref={bottomPanelRef}
        className="absolute bottom-0 left-0 w-full h-[51%] preloader-curtain"
      />

      {/* Center Typography styled with Geist Mono & Dusty Rose */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 font-mono transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
      >
        <div className="flex items-center gap-2 mb-4 px-3.5 py-1 rounded-full border border-[rgba(184,91,120,0.22)] bg-[rgba(184,91,120,0.06)] text-[11px] font-mono tracking-widest uppercase text-[#9E8F8B] light:text-[#6B5B56]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B85B78] animate-pulse" />
          <span>Curated Systems &bull; 2026</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FDFBF7] light:text-[#1A1412] max-w-3xl leading-[1.15]">
          WELCOME TO <br />
          <span className="text-[#C98CA2] light:text-[#B85B78] drop-shadow-[0_0_24px_rgba(184,91,120,0.35)]">
            ASHMITA&apos;S WORLD
          </span>
        </h1>

        <p className="mt-4 text-xs sm:text-sm tracking-wider text-[#9E8F8B] light:text-[#9C8B87] uppercase">
          AI/ML Engineer &bull; Speech &bull; Agentic Architectures
        </p>

        {/* Interactive Click-to-Enter Button / Trigger */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[rgba(184,91,120,0.35)] bg-[rgba(184,91,120,0.08)] backdrop-blur-sm text-xs font-mono font-medium tracking-widest text-[#FDFBF7] light:text-[#1A1412] shadow-[0_0_24px_rgba(184,91,120,0.2)] group-hover:shadow-[0_0_36px_rgba(184,91,120,0.4)] group-hover:border-[#B85B78] transition-all duration-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B85B78] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B85B78]" />
            </span>
            <span className="tracking-widest uppercase">CLICK TO ENTER</span>
            <span className="text-[#C98CA2] light:text-[#B85B78] font-bold group-hover:translate-x-1 transition-transform">
              &rarr;
            </span>
          </div>

          <p className="text-[11px] font-mono text-[#9E8F8B] light:text-[#9C8B87] tracking-wider uppercase opacity-80 animate-pulse">
            [ Press Enter or click anywhere to initialize runtime ]
          </p>
        </div>
      </div>
    </div>
  );
}
