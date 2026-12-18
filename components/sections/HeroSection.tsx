"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/content/portfolio";

export default function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[min(calc(100vh-72px),790px)] flex items-center py-6 sm:py-10 lg:py-12 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Cutout Portrait + Subtle 3D Crema Marfil, Dusty Rose & Gold Accent */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px] h-[360px] sm:h-[460px] lg:h-[560px] flex items-end justify-center">
              {/* 3D Architectural Backdrop Rig */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ perspective: "1100px" }}
              >
                {/* Warm Golden Radial Lighting */}
                <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px] rounded-full bg-[radial-gradient(circle,rgba(226,193,138,0.38)_0%,rgba(201,170,122,0.12)_48%,transparent_72%)] blur-xl -translate-y-4" />

                {/* Secondary Fluted Dusty Rose Architectural Capsule (peeks left behind marble disc) */}
                <div
                  className="fluted-rose-surface absolute w-[155px] h-[200px] sm:w-[195px] sm:h-[250px] lg:w-[215px] lg:h-[275px] rounded-full border-[1.5px] border-[#DBBD8C]/65 shadow-[0_24px_48px_-18px_rgba(105,55,62,0.32)] transition-transform duration-500 ease-out"
                  style={{
                    transform: `rotateY(${(-14 + tilt.x * 5).toFixed(2)}deg) rotateX(${(6 - tilt.y * 4).toFixed(2)}deg) translate(${(-74 + tilt.x * 8).toFixed(1)}px, ${(36 + tilt.y * 6).toFixed(1)}px)`,
                  }}
                />

                {/* Tilted Crema Marfil Veined Marble Capsule */}
                <div
                  className="crema-marfil-capsule absolute w-[210px] h-[300px] sm:w-[260px] sm:h-[370px] lg:w-[290px] lg:h-[415px] rounded-full border-[1.5px] border-[#C9AA7A]/65 shadow-[inset_0_0_28px_rgba(255,255,255,0.72),0_30px_60px_-22px_rgba(72,48,42,0.18)] overflow-hidden transition-transform duration-500 ease-out"
                  style={{
                    transform: `rotateY(${(16 + tilt.x * 6).toFixed(2)}deg) rotateX(${(8 - tilt.y * 5).toFixed(2)}deg) rotateZ(4deg) translate(${(6 - tilt.x * 5).toFixed(1)}px, ${(-10 - tilt.y * 5).toFixed(1)}px)`,
                  }}
                >
                  <svg
                    viewBox="0 0 300 440"
                    fill="none"
                    className="w-full h-full opacity-25"
                  >
                    <path
                      d="M-20 120 C70 95, 160 175, 320 130"
                      stroke="#B69674"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-20 260 C95 215, 175 305, 320 250"
                      stroke="#B69674"
                      strokeWidth="1"
                    />
                    <path
                      d="M40 -10 C90 140, 190 220, 260 450"
                      stroke="#C9AA7A"
                      strokeWidth="0.9"
                    />
                  </svg>
                </div>

                {/* Brushed Champagne-Gold 3D Orbital Ring */}
                <div
                  className="absolute w-[275px] h-[275px] sm:w-[345px] sm:h-[345px] lg:w-[390px] lg:h-[390px] rounded-full border-[1.5px] border-[#C9AA7A]/75 shadow-[0_0_22px_rgba(226,193,138,0.24)] transition-transform duration-500 ease-out"
                  style={{
                    transform: `rotateX(${(64 - tilt.y * 6).toFixed(2)}deg) rotateY(${(20 + tilt.x * 7).toFixed(2)}deg) translate(4px, 12px)`,
                  }}
                >
                  <div className="absolute inset-3.5 rounded-full border border-dashed border-[#A66770]/28" />
                </div>
              </div>

              {/* Authentic Foreground Cutout Portrait */}
              <div className="relative z-10 h-[355px] sm:h-[455px] lg:h-[550px] w-full flex items-end justify-center">
                <Image
                  src={portfolioData.hero.portraitSrc}
                  alt={portfolioData.hero.portraitAlt}
                  width={1145}
                  height={1374}
                  priority
                  sizes="(max-width: 640px) 310px, (max-width: 1024px) 380px, 440px"
                  className="h-full w-auto max-w-full object-contain object-bottom portrait-cutout-mask select-none"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Prominent Name, Two-Line Intro & Quiet Actions */}
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 reveal-soft">
            <h1 className="mb-6 sm:mb-7">
              <span className="block font-serif italic font-semibold tracking-[-0.015em] leading-[0.92] text-[#8A4E57] text-[clamp(2.9rem,11.2vw,6.2rem)] lg:text-[clamp(4rem,6.6vw,6.4rem)]">
                {portfolioData.name.first}
              </span>
              <span className="block font-serif italic font-semibold tracking-[-0.02em] leading-[0.92] text-[#8A4E57] text-[clamp(2.7rem,10vw,5.4rem)] lg:text-[clamp(3.5rem,5.6vw,5.4rem)] mt-0.5 sm:mt-1 ml-0.5">
                {portfolioData.name.last}
              </span>
            </h1>

            <p className="max-w-[50ch] text-[15.5px] sm:text-[17px] leading-[1.68] text-[#5E534F] font-normal mb-8">
              {portfolioData.hero.intro}
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#A66770] text-[#FFFDF9] text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(166,103,112,0.55)] hover:bg-[#8A4E57] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{portfolioData.hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="text-sm font-medium text-[#241D1B] border-b border-[#A66770]/45 pb-0.5 hover:text-[#8A4E57] hover:border-[#8A4E57] transition-colors"
              >
                {portfolioData.hero.secondaryCtaLabel}
              </a>
            </div>

            <div className="hidden lg:inline-flex items-center gap-2.5 mt-12 text-[11px] tracking-[0.16em] uppercase text-[#8C7F7A]">
              <span className="w-7 h-px bg-[#C9AA7A]" />
              <span>Scroll to explore</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
