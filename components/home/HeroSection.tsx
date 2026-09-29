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
      {/* Crisp Electric Cyan & Ambient Halo Background Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-[hsl(185,85%,55%)]/[0.04] blur-[140px]" />
        <div className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-[#FCF1D0]/[0.025] blur-[120px]" />
        <div className="absolute -bottom-20 left-10 w-[500px] h-[500px] rounded-full bg-[hsl(217,91%,60%)]/[0.03] blur-[140px]" />
      </div>

      {/* Top Node Status & Cluster Verification */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Badge variant="teal" className="py-1 px-3.5">
          <span className="relative flex h-2 w-2 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(185,85%,55%)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(185,85%,55%)]"></span>
          </span>
          LIVE NODE: ONLINE | LATENCY 14MS
        </Badge>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[hsl(215,12%,70%)] border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,14%,10%)]/60 px-3 py-1 rounded-full">
          <Activity className="h-3 w-3 text-[hsl(142,71%,45%)]" /> CLUSTER: US-EAST-1
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[hsl(215,10%,45%)]">
          <ShieldCheck className="h-3 w-3 text-[hsl(185,85%,55%)]" /> VERIFIED RUNTIME
        </span>
      </div>

      {/* Editorial Main Headline with Electric Cyan Subtitle */}
      <div className="max-w-4xl space-y-5">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[hsl(210,20%,98%)] leading-[1.08]">
          Ashmita Goyal
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-mono font-medium text-[hsl(185,85%,55%)] mt-3 tracking-tight">
            — AI/ML Engineer & Systems Architect
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-[hsl(215,12%,70%)] max-w-2xl font-normal leading-relaxed pt-1">
          Engineering autonomous agent swarms, multimodal RAG pipelines, and high-performance intelligent interfaces with deterministic latency and verifiable safety bounds.
        </p>
      </div>

      {/* CTAs & Terminal Command */}
      <div className="mt-12 flex flex-wrap items-center gap-4">
        {/* Luxury Cream Primary CTA with dark obsidian text for unforgettable pop */}
        <Link href="#flagship-projects">
          <Button size="lg" className="group shadow-[0_0_24px_rgba(252,241,208,0.25)] hover:shadow-[0_0_36px_rgba(252,241,208,0.45)]">
            Explore Case Studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>

        {/* Interactive CLI Terminal Runner */}
        <div className="flex items-center rounded-lg border border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,14%,10%)]/80 backdrop-blur-md px-3.5 py-2.5 text-xs font-mono text-[hsl(210,20%,98%)] shadow-sm">
          <Terminal className="h-3.5 w-3.5 mr-2 text-[hsl(185,85%,55%)] opacity-80" />
          <span className="text-[hsl(215,10%,45%)] mr-1.5">$</span>
          <span className="text-[hsl(210,20%,98%)] mr-3 font-medium">npx ashmita@latest</span>
          <button
            onClick={handleCopyCommand}
            type="button"
            className="text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] transition-colors cursor-pointer p-0.5"
            title="Copy command to clipboard"
            aria-label="Copy terminal command"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[hsl(142,71%,45%)]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Secondary Resume PDF CTA with Electric Cyan accents */}
        <Link
          href="/Ashmita_Goyal_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="secondary" size="lg">
            <FileDown className="h-4 w-4 text-[hsl(185,85%,55%)]" />
            Resume PDF
          </Button>
        </Link>

        {/* Quick Actions ⌘K */}
        <button
          onClick={openMenu}
          type="button"
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono text-[hsl(215,12%,70%)] hover:text-[hsl(185,85%,55%)] transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[hsl(185,85%,55%)]" />
          Quick Actions (⌘K)
        </button>
      </div>

      {/* Metric Cards Bar - Obsidian with Cyan Callouts */}
      <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
        <div className="p-4 rounded-xl bg-[hsl(220,14%,10%)]/60 border border-[hsla(0,0%,100%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[hsla(185,85%,55%,0.35)] hover:bg-[hsl(220,12%,14%)]/70">
          <p className="text-2xl font-mono font-bold text-[hsl(210,20%,98%)]">
            &lt; 150<span className="text-xs text-[hsl(185,85%,55%)] ml-0.5">ms</span>
          </p>
          <p className="text-xs font-mono text-[hsl(215,10%,45%)] mt-1.5 tracking-tight">
            Speech-to-Speech Latency
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[hsl(220,14%,10%)]/60 border border-[hsla(0,0%,100%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[hsla(185,85%,55%,0.35)] hover:bg-[hsl(220,12%,14%)]/70">
          <p className="text-2xl font-mono font-bold text-[hsl(210,20%,98%)]">
            99.4<span className="text-xs text-[hsl(142,71%,45%)] ml-0.5">%</span>
          </p>
          <p className="text-xs font-mono text-[hsl(215,10%,45%)] mt-1.5 tracking-tight">
            Swarm Consensus Accuracy
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[hsl(220,14%,10%)]/60 border border-[hsla(0,0%,100%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[hsla(185,85%,55%,0.35)] hover:bg-[hsl(220,12%,14%)]/70">
          <p className="text-2xl font-mono font-bold text-[hsl(210,20%,98%)]">
            4.8<span className="text-xs text-[hsl(185,85%,55%)] ml-0.5">M</span>
          </p>
          <p className="text-xs font-mono text-[hsl(215,10%,45%)] mt-1.5 tracking-tight">
            Tokens / Sec Throughput
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[hsl(220,14%,10%)]/60 border border-[hsla(0,0%,100%,0.08)] backdrop-blur-sm transition-all duration-300 hover:border-[hsla(185,85%,55%,0.35)] hover:bg-[hsl(220,12%,14%)]/70">
          <p className="text-2xl font-mono font-bold text-[hsl(210,20%,98%)]">
            50<span className="text-xs text-[hsl(217,91%,60%)] ml-0.5">k+</span>
          </p>
          <p className="text-xs font-mono text-[hsl(215,10%,45%)] mt-1.5 tracking-tight">
            Safety Stress Vectors
          </p>
        </div>
      </div>
    </section>
  );
}
