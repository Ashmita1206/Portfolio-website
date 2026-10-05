"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Terminal,
  Check,
  Copy,
  FileDown,
  Sparkles,
  Activity,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useCommandMenu } from "@/components/layout/CommandMenuContext";

const TECH_STACK = [
  { name: "Python", category: "Core Lang" },
  { name: "Qwen", category: "Local LLM" },
  { name: "Faster-Whisper", category: "Speech ASR" },
  { name: "Next.js", category: "Full-Stack" },
  { name: "PyTorch", category: "Deep Learning" },
  { name: "ChromaDB", category: "Vector Store" },
  { name: "Flask", category: "Backend API" },
];

export default function HeroSection() {
  const [copied, setCopied] = useState(false);
  const { openMenu } = useCommandMenu();

  const handleCopyCommand = () => {
    navigator.clipboard.writeText("npx ashmita-portfolio@latest");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-12 sm:pt-16 pb-20">
      {/* Ivory & Dusty Rose Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[#C98CA2]/[0.07] blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-[#B85B78]/[0.06] blur-[120px]" />
        <div className="absolute -bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-[#C98CA2]/[0.05] blur-[140px]" />
      </div>

      {/* Hero 2-Column Grid: Text & Stack on Left, Editorial Glass Photo on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headlines, Bio, Tech Badges & CTAs */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-6">
          {/* Top Node Status & Cluster Verification */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Badge variant="cream" className="py-1 px-3.5">
              <span className="relative flex h-2 w-2 mr-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C98CA2] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C98CA2]"></span>
              </span>
              LIVE NODE: ONLINE | LATENCY 14MS
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D0C5C0] light:text-[#6B5B56] border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] bg-[#1E1716]/80 light:bg-white/80 px-3 py-1 rounded-full">
              <Activity className="h-3 w-3 text-[#85C497]" /> CLUSTER: US-EAST-1
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#9E8F8B] light:text-[#9C8B87]">
              <ShieldCheck className="h-3 w-3 text-[#C98CA2] light:text-[#B85B78]" /> VERIFIED RUNTIME
            </span>
          </div>

          {/* Editorial Main Headline with Dusty Rose Subtitle */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-[#FDFBF7] light:text-[#1A1412] leading-[1.06]">
              Ashmita Goyal
              <span className="block text-2xl sm:text-3xl md:text-4xl font-mono font-medium text-[#C98CA2] light:text-[#B85B78] mt-3 tracking-tight">
                — AI/ML Engineer &amp; Systems Builder
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#D0C5C0] light:text-[#6B5B56] max-w-2xl font-normal leading-relaxed pt-1">
              Engineering modular speech-processing pipelines, LLM inference architectures, and intelligent systems with Faster-Whisper, Qwen, and modern web systems.
            </p>
          </div>

          {/* Core Technical Stack Interactive Badges */}
          <div className="pt-2 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C98CA2] light:bg-[#B85B78]" />
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#9E8F8B] light:text-[#9C8B87]">
                // CORE ARCHITECTURAL STACK
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#1E1716]/85 light:bg-white/90 border border-[hsla(20,20%,85%,0.1)] light:border-[rgba(184,91,120,0.2)] text-[#FDFBF7] light:text-[#1A1412] hover:border-[#C98CA2] light:hover:border-[#B85B78] hover:text-[#C98CA2] light:hover:text-[#B85B78] hover:-translate-y-0.5 transition-all duration-200 shadow-sm cursor-default"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C98CA2] light:bg-[#B85B78] group-hover:scale-125 transition-transform" />
                  <span className="font-medium">{tech.name}</span>
                  <span className="text-[10px] text-[#9E8F8B] light:text-[#9C8B87] group-hover:text-[#C98CA2]/80 light:group-hover:text-[#B85B78]/80">
                    {tech.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTAs & Terminal Command */}
          <div className="pt-4 flex flex-wrap items-center gap-3.5 sm:gap-4">
            {/* Luxury Dusty Rose Primary CTA */}
            <Link href="#flagship-projects">
              <Button size="lg" className="group shadow-[0_0_24px_rgba(201,140,162,0.35)] hover:shadow-[0_0_36px_rgba(201,140,162,0.55)]">
                Explore Case Studies
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            {/* Interactive CLI Terminal Runner */}
            <div className="flex items-center rounded-lg border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.2)] bg-[#1E1716]/90 light:bg-white/90 backdrop-blur-md px-3.5 py-2.5 text-xs font-mono text-[#FDFBF7] light:text-[#1A1412] shadow-sm">
              <Terminal className="h-3.5 w-3.5 mr-2 text-[#C98CA2] light:text-[#B85B78] opacity-80" />
              <span className="text-[#9E8F8B] light:text-[#9C8B87] mr-1.5">$</span>
              <span className="text-[#FDFBF7] light:text-[#1A1412] mr-3 font-medium">npx ashmita@latest</span>
              <button
                onClick={handleCopyCommand}
                type="button"
                className="text-[#9E8F8B] hover:text-[#C98CA2] light:hover:text-[#B85B78] transition-colors cursor-pointer p-0.5"
                title="Copy command to clipboard"
                aria-label="Copy terminal command"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#85C497]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Secondary Resume PDF CTA */}
            <Link
              href="/Ashmita_Goyal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="lg">
                <FileDown className="h-4 w-4 text-[#C98CA2] light:text-[#B85B78]" />
                Resume PDF
              </Button>
            </Link>

            {/* Quick Actions ⌘K */}
            <button
              onClick={openMenu}
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#D0C5C0] light:text-[#6B5B56] hover:text-[#C98CA2] light:hover:text-[#B85B78] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C98CA2] light:text-[#B85B78]" />
              Quick Actions (⌘K)
            </button>
          </div>
        </div>

        {/* Right Column: Editorial Glassmorphic Portrait Frame */}
        <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
          <div className="relative group w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px]">
            {/* Ambient Multi-Hue Halo Glow */}
            <div className="absolute -inset-2.5 rounded-[2.5rem] bg-gradient-to-tr from-[#C98CA2]/30 via-[#B85B78]/25 to-[#F5EBE6]/15 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Outer Glass Bezel Card */}
            <div className="relative rounded-[2rem] p-3 sm:p-3.5 bg-[#1E1716]/75 light:bg-white/80 backdrop-blur-2xl border border-[hsla(20,20%,85%,0.15)] light:border-[rgba(184,91,120,0.25)] shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:-translate-y-1">
              
              {/* Top-Left Floating Badge: Available for SDE / AI Roles */}
              <div className="absolute top-6 left-6 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-[#120E0D]/85 light:bg-[#FCFBF9]/95 border border-[hsla(20,20%,85%,0.18)] light:border-[rgba(184,91,120,0.3)] backdrop-blur-md shadow-lg text-[11px] font-mono text-[#FDFBF7] light:text-[#1A1412]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#78B887] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#78B887]"></span>
                </span>
                <span className="tracking-wide">AI/ML ENGINEER</span>
              </div>

              {/* Top-Right Monogram / Year Stamp */}
              <div className="absolute top-6 right-6 z-20 px-2.5 py-1 rounded-md bg-[#120E0D]/85 light:bg-[#FCFBF9]/95 border border-[hsla(20,20%,85%,0.15)] light:border-[rgba(184,91,120,0.25)] text-[10px] font-mono text-[#C98CA2] light:text-[#B85B78] backdrop-blur-md shadow-md">
                AG // 2026
              </div>

              {/* Photo Frame Container */}
              <div className="relative aspect-[4/5] w-full rounded-[1.5rem] overflow-hidden bg-[#120E0D]">
                <Image
                  src="/ashmita_profile.jpg"
                  alt="Ashmita Goyal — AI/ML Engineer & Systems Builder"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 380px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle vignette gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D]/90 via-[#120E0D]/15 to-transparent pointer-events-none" />

                {/* Bottom Glass Caption Bar inside photo */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#120E0D]/85 light:bg-white/90 backdrop-blur-md border border-[hsla(20,20%,85%,0.15)] light:border-[rgba(184,91,120,0.25)]">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold tracking-tight text-[#FDFBF7] light:text-[#1A1412]">
                          Ashmita Goyal
                        </p>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C98CA2] light:text-[#B85B78]" />
                      </div>
                      <p className="text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-0.5">
                        B.Tech Data Science &bull; 9.31 CGPA
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-[#C98CA2]/15 light:bg-[#B85B78]/15 text-[#C98CA2] light:text-[#B85B78] border border-[#C98CA2]/25">
                        C-DOT &bull; NSUT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards Bar - Verified Resume Highlights & Academic Excellence */}
      <div className="mt-14 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full">
        <div className="p-4 rounded-xl bg-[#1E1716]/80 light:bg-white/80 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[#C98CA2]/35 light:hover:border-[#B85B78]/35 hover:bg-[#2A2120]/85 light:hover:bg-white hover:translate-y-[-2px]">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7] light:text-[#1A1412]">
            9.31<span className="text-xs text-[#C98CA2] light:text-[#B85B78] ml-0.5">/10</span>
          </p>
          <p className="text-xs font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-1.5 tracking-tight">
            CGPA (B.Tech Data Science, DSEU)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1E1716]/80 light:bg-white/80 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[#C98CA2]/35 light:hover:border-[#B85B78]/35 hover:bg-[#2A2120]/85 light:hover:bg-white hover:translate-y-[-2px]">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7] light:text-[#1A1412]">
            3rd<span className="text-xs text-[#85C497] ml-0.5">Place</span>
          </p>
          <p className="text-xs font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-1.5 tracking-tight">
            Cognizance&apos;25, IIT Roorkee
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1E1716]/80 light:bg-white/80 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[#C98CA2]/35 light:hover:border-[#B85B78]/35 hover:bg-[#2A2120]/85 light:hover:bg-white hover:translate-y-[-2px]">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7] light:text-[#1A1412]">
            Top 5<span className="text-xs text-[#C98CA2] light:text-[#B85B78] ml-0.5">/ 1k+</span>
          </p>
          <p className="text-xs font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-1.5 tracking-tight">
            Dev-Delight Hackathon
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1E1716]/80 light:bg-white/80 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] backdrop-blur-sm transition-all duration-300 hover:border-[#C98CA2]/35 light:hover:border-[#B85B78]/35 hover:bg-[#2A2120]/85 light:hover:bg-white hover:translate-y-[-2px]">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7] light:text-[#1A1412]">
            2<span className="text-xs text-[#C98CA2] light:text-[#B85B78] ml-0.5">Internships</span>
          </p>
          <p className="text-xs font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-1.5 tracking-tight">
            C-DOT &amp; NSUT CoE in AI
          </p>
        </div>
      </div>
    </section>
  );
}
