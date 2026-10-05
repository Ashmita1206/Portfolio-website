"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Terminal, Check, Copy, FileDown, Sparkles, Activity, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useCommandMenu } from "@/components/layout/CommandMenuContext";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);
  const { openMenu } = useCommandMenu();

  const handleCopyCommand = () => {
    navigator.clipboard.writeText("npx ashmita-portfolio@latest");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-16 pb-20">
      {/* Warm Bronze & Ambient Cream Background Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[#C5A880]/[0.05] blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-[#FCF1D0]/[0.035] blur-[120px]" />
        <div className="absolute -bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-[#D4B595]/[0.04] blur-[140px]" />
      </div>

      {/* Top Node Status & Cluster Verification */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Badge variant="cream" className="py-1 px-3.5">
          <span className="relative flex h-2 w-2 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FCF1D0] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FCF1D0]"></span>
          </span>
          LIVE NODE: ONLINE | LATENCY 14MS
        </Badge>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C5BDB5] border border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/80 px-3 py-1 rounded-full">
          <Activity className="h-3 w-3 text-[#78B887]" /> CLUSTER: US-EAST-1
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#8C827A]">
          <ShieldCheck className="h-3 w-3 text-[#D4B595]" /> VERIFIED RUNTIME
        </span>
      </div>

      {/* Editorial Main Headline with Warm Cream Subtitle */}
      <div className="max-w-4xl space-y-5">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FDFBF7] leading-[1.08]">
          Ashmita Goyal
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-mono font-medium text-[#FCF1D0] mt-3 tracking-tight">
            — AI/ML Engineer & Systems Builder
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[#C5BDB5] max-w-2xl font-normal leading-relaxed pt-1">
          Engineering modular speech-processing pipelines, LLM inference architectures, and intelligent systems with Faster-Whisper, Qwen, and modern web systems.
        </p>
      </div>

      {/* CTAs & Terminal Command */}
      <div className="mt-12 flex flex-wrap items-center gap-4">
        {/* Luxury Cream Primary CTA with dark espresso text for unmistakable presence */}
        <Link href="#flagship-projects">
          <Button size="lg" className="group shadow-[0_0_24px_rgba(252,241,208,0.25)] hover:shadow-[0_0_36px_rgba(252,241,208,0.45)]">
            Explore Case Studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>

        {/* Interactive CLI Terminal Runner */}
        <div className="flex items-center rounded-lg border border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 backdrop-blur-md px-3.5 py-2.5 text-xs font-mono text-[#FDFBF7] shadow-sm">
          <Terminal className="h-3.5 w-3.5 mr-2 text-[#D4B595] opacity-80" />
          <span className="text-[#8C827A] mr-1.5">$</span>
          <span className="text-[#FDFBF7] mr-3 font-medium">npx ashmita@latest</span>
          <button
            onClick={handleCopyCommand}
            type="button"
            className="text-[#8C827A] hover:text-[#FCF1D0] transition-colors cursor-pointer p-0.5"
            title="Copy command to clipboard"
            aria-label="Copy terminal command"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#78B887]" />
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
            <FileDown className="h-4 w-4 text-[#D4B595]" />
            Resume PDF
          </Button>
        </Link>

        {/* Quick Actions ⌘K */}
        <button
          onClick={openMenu}
          type="button"
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-[#C5BDB5] hover:text-[#FCF1D0] transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D4B595]" />
          Quick Actions (⌘K)
        </button>
      </div>

      {/* Metric Cards Bar - Verified Resume Highlights & Academic Excellence */}
      <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
        <div className="p-4 rounded-xl bg-[#1A1512]/80 border border-[hsla(30,15%,85%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#FCF1D0]/30 hover:bg-[#241E1A]/85">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7]">
            9.31<span className="text-xs text-[#FCF1D0] ml-0.5">/10</span>
          </p>
          <p className="text-xs font-mono text-[#8C827A] mt-1.5 tracking-tight">
            CGPA (B.Tech Data Science, DSEU)
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1A1512]/80 border border-[hsla(30,15%,85%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#FCF1D0]/30 hover:bg-[#241E1A]/85">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7]">
            3rd<span className="text-xs text-[#78B887] ml-0.5">Place</span>
          </p>
          <p className="text-xs font-mono text-[#8C827A] mt-1.5 tracking-tight">
            Cognizance'25, IIT Roorkee
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1A1512]/80 border border-[hsla(30,15%,85%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#FCF1D0]/30 hover:bg-[#241E1A]/85">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7]">
            Top 5<span className="text-xs text-[#FCF1D0] ml-0.5">/ 1k+</span>
          </p>
          <p className="text-xs font-mono text-[#8C827A] mt-1.5 tracking-tight">
            Dev-Delight Hackathon
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#1A1512]/80 border border-[hsla(30,15%,85%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[#FCF1D0]/30 hover:bg-[#241E1A]/85">
          <p className="text-2xl font-mono font-bold text-[#FDFBF7]">
            2<span className="text-xs text-[#D4B595] ml-0.5">Internships</span>
          </p>
          <p className="text-xs font-mono text-[#8C827A] mt-1.5 tracking-tight">
            C-DOT & NSUT CoE in AI
          </p>
        </div>
      </div>
    </section>
  );
}
