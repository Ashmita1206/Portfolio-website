import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu, ShieldCheck, Zap } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export const metadata = {
  title: "About & Engineering Philosophy | Ashmita Goyal",
  description: "Systems philosophy, engineering background, and architecture principles of Ashmita Goyal.",
};

export default function AboutPage() {
  const principles = [
    {
      icon: <Zap className="h-5 w-5 text-[hsl(185,85%,55%)]" />,
      title: "Deterministic Latency over Brute Force",
      desc: "Optimizing streaming inference, memory bounds, and GPU kernel efficiency to guarantee sub-150ms real-time responsiveness.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-[hsl(142,71%,45%)]" />,
      title: "Verifiable Agentic Safety",
      desc: "Architecting autonomous systems with dynamic consensus loops, strict verification gates, and bounded state rollback mechanisms.",
    },
    {
      icon: <Cpu className="h-5 w-5 text-[hsl(217,91%,60%)]" />,
      title: "Distributed Fault-Tolerance",
      desc: "Engineering self-healing pipelines that withstand node eviction, network partitioning, and unpredictable checkpoint failures.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to System Overview
        </Link>
      </div>

      <header className="border-b border-[hsla(0,0%,100%,0.08)] pb-10 mb-12">
        <Badge variant="teal" className="mb-4">
          // 03. BIOGRAPHY & PHILOSOPHY
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(210,20%,98%)]">
          Engineering Intelligent Systems at Scale
        </h1>
        <p className="mt-4 text-lg text-[hsl(215,12%,70%)] leading-relaxed max-w-3xl">
          I am an AI/ML Engineer and Systems Architect focused on bridging frontier machine learning models with distributed, production-grade infrastructure.
        </p>
      </header>

      {/* Narrative Section */}
      <section className="space-y-6 mb-16 text-base text-[hsl(215,12%,75%)] leading-relaxed">
        <p>
          My work spans the intersection of autonomous multi-agent orchestration, multimodal speech-to-speech retrieval pipelines, and distributed LLM benchmark clusters. I design architectures that minimize cognitive overhead for users while maintaining rigorous mathematical safety boundaries.
        </p>
        <p>
          Whether optimizing cross-attention decoders for sub-100ms vector lookups or building fault-tolerant Ray worker pools that evaluate 50,000+ safety vectors, my focus is relentlessly on reliability, verifiable metrics, and deterministic execution.
        </p>
      </section>

      {/* Core Principles */}
      <section className="mb-16">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[hsl(185,85%,55%)] mb-6">
          Architectural Core Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((p, idx) => (
            <Card key={idx} className="p-6 border-[hsla(0,0%,100%,0.08)]">
              <div className="p-2.5 rounded-lg bg-[hsl(220,12%,14%)] border border-[hsla(0,0%,100%,0.06)] w-fit mb-4">
                {p.icon}
              </div>
              <h3 className="text-base font-bold text-[hsl(210,20%,98%)] mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-[hsl(215,12%,70%)] leading-relaxed">
                {p.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}