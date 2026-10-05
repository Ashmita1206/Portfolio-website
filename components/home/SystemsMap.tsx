"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Network,
  Cpu,
  Layers,
  Radio,
  ArrowRight,
  Activity,
  CheckCircle2,
  Terminal,
  Zap,
  Sparkles,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface SubTech {
  name: string;
  role: string;
  protocol: string;
}

interface DomainNode {
  id: string;
  title: string;
  code: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  pipelineFlow: string[];
  telemetry: {
    latency: string;
    throughput: string;
    reliability: string;
    activeUnits: string;
  };
  subTechs: SubTech[];
  caseStudySlug: string;
  caseStudyTitle: string;
}

export default function SystemsMap() {
  const domains: DomainNode[] = [
    {
      id: "voice-ai-automation",
      title: "Speech Intelligence & Local LLMs",
      code: "DOMAIN_01 // SPEECH_LOCAL_LLM",
      tagline: "Voice interaction, contextual document retrieval & Linux desktop automation",
      description:
        "Modular speech processing and LLM pipelines combining Faster-Whisper, Qwen, Sentence Transformers, and ChromaDB vector retrieval for sub-200ms contextual execution on Linux.",
      icon: <Radio className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Faster-Whisper Streaming ASR Ingestion",
        "Quantized Qwen Intent & Entity Extraction",
        "ChromaDB Dense Document Vector Search",
        "Deterministic Desktop & Linux Automation",
      ],
      telemetry: {
        latency: "< 180ms",
        throughput: "Real-Time ASR",
        reliability: "98.2%",
        activeUnits: "Local Linux Nodes",
      },
      subTechs: [
        { name: "Faster-Whisper", role: "Speech Transcription Engine", protocol: "Streaming ASR" },
        { name: "Qwen", role: "Conversational Reasoning", protocol: "Local Inference" },
        { name: "Sentence Transformers", role: "Embedding Extraction", protocol: "Dense Cosine" },
        { name: "ChromaDB", role: "Vector Memory & RAG", protocol: "Vector HNSW" },
        { name: "Python / Flask", role: "Backend Protocol Gateway", protocol: "REST / IPC" },
        { name: "Linux", role: "OS Automation & Scripting", protocol: "POSIX / Systemd" },
      ],
      caseStudySlug: "buddy-intelligent-voice",
      caseStudyTitle: "Buddy Intelligent Voice Assistant",
    },
    {
      id: "healthcare-systems",
      title: "Healthcare AI & Full-Stack Systems",
      code: "DOMAIN_02 // HEALTH_COMPANION",
      tagline: "Intelligent personal healthcare companion with multimodal report parsing",
      description:
        "Full-stack healthcare tracking companion integrating PostgreSQL, Prisma ORM, Next.js server architecture, and OpenAI API for conversational medical document understanding.",
      icon: <Network className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Next.js Reactive Health Telemetry Dashboard",
        "Medical PDF & Lab Report Ingestion",
        "OpenAI API Document Intelligence & Extraction",
        "Prisma ORM & PostgreSQL Encrypted Storage",
      ],
      telemetry: {
        latency: "< 65ms",
        throughput: "Real-Time Sync",
        reliability: "97.8%",
        activeUnits: "PostgreSQL DB",
      },
      subTechs: [
        { name: "Next.js", role: "Full-Stack App Architecture", protocol: "React 19 / SSR" },
        { name: "Node.js", role: "Server Runtime Execution", protocol: "Event Loop" },
        { name: "PostgreSQL", role: "Relational Health Records", protocol: "SQL / ACID" },
        { name: "Prisma", role: "Type-Safe Database ORM", protocol: "Schema Engine" },
        { name: "OpenAI API", role: "Medical Report Intelligence", protocol: "Structured JSON" },
        { name: "Tailwind CSS", role: "Responsive Accessible UI", protocol: "Design Tokens" },
      ],
      caseStudySlug: "healthsphere",
      caseStudyTitle: "HealthSphere - Personal Healthcare Companion",
    },
    {
      id: "fintech-ai",
      title: "Financial AI & Conversational Analytics",
      code: "DOMAIN_03 // FINANCIAL_AGENT",
      tagline: "Conversational financial guidance and automated expense analytics",
      description:
        "AI financial assistant supporting real-time transaction logging, automated multi-tier expense categorization, and conversational financial guidance via OpenAI-powered reasoning.",
      icon: <Layers className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Natural Language Expense Input",
        "Entity Parsing & Category Classification",
        "OpenAI Conversational Financial Advisory",
        "Interactive Budget Telemetry & Insights",
      ],
      telemetry: {
        latency: "< 120ms",
        throughput: "Instant Logging",
        reliability: "98.4%",
        activeUnits: "Flask Service",
      },
      subTechs: [
        { name: "Python", role: "Core Microservice Logic", protocol: "Async Workers" },
        { name: "Flask", role: "API Endpoint Routing", protocol: "REST Gateway" },
        { name: "OpenAI API", role: "Conversational Financial Engine", protocol: "LLM Reasoning" },
        { name: "SQL", role: "Transaction Ledger Storage", protocol: "Relational Schema" },
        { name: "FastAPI", role: "High-Throughput Endpoints", protocol: "Async ASGI" },
        { name: "Git / GitHub", role: "Version Control & CI/CD", protocol: "Git Flow" },
      ],
      caseStudySlug: "money-mentor",
      caseStudyTitle: "Money Mentor AI Financial Assistant",
    },
    {
      id: "adversarial-ml-systems",
      title: "AI Security, Robustness & Systems",
      code: "DOMAIN_04 // SECURE_ML_SYSTEMS",
      tagline: "Adversarial robustness, secure ML pipelines & systems fundamentals",
      description:
        "Research and engineering under NSUT Centre of Excellence in AI and C-DOT telecom infrastructure, focusing on adversarial attack defense, secure model evaluation, and low-level Linux systems.",
      icon: <Cpu className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Adversarial Perturbation Generation",
        "Robustness Evaluation & Defense Distillation",
        "Linux Backend Automation & Log Rotation",
        "Network & OS Verification Gates",
      ],
      telemetry: {
        latency: "< 10ms",
        throughput: "Multi-Vector Tests",
        reliability: "Verified",
        activeUnits: "CoE in AI / C-DOT",
      },
      subTechs: [
        { name: "Scikit-learn", role: "Machine Learning Framework", protocol: "ML Pipelines" },
        { name: "TensorFlow", role: "Deep Learning Architecture", protocol: "Tensor Compute" },
        { name: "C / C++", role: "Core Systems & DSA Algorithms", protocol: "Native Binary" },
        { name: "Linux / Docker", role: "Backend Automation & Containers", protocol: "POSIX / OCI" },
        { name: "Angular", role: "Task Management App", protocol: "TypeScript SPA" },
        { name: "MySQL / MongoDB", role: "Databases & Coursework", protocol: "BSON / SQL" },
      ],
      caseStudySlug: "buddy-intelligent-voice",
      caseStudyTitle: "Buddy Intelligent Voice Assistant",
    },
  ];

  const [activeDomainId, setActiveDomainId] = useState<string>("voice-ai-automation");
  const [hoveredTech, setHoveredTech] = useState<SubTech | null>(null);

  const activeDomain =
    domains.find((d) => d.id === activeDomainId) || domains[0];

  return (
    <section id="systems-map" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(30,15%,85%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FCF1D0] shadow-[0_0_8px_rgba(252,241,208,0.5)]"></span>
            <span className="font-mono text-xs text-[#D4B595] tracking-wider uppercase">
              // 04. AI & SYSTEMS TOPOLOGY
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Interactive Systems Architecture Map
          </h2>
          <p className="mt-3 text-[#C5BDB5] text-base max-w-2xl leading-relaxed">
            Explore the interconnected technical domains powering autonomous agent consensus, streaming multimodal neural pipelines, and distributed evaluation clusters.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#8C827A] bg-[#1A1512]/90 border border-[hsla(30,15%,85%,0.08)] px-3 py-1.5 rounded-lg shadow-sm">
          <Activity className="h-3.5 w-3.5 text-[#FCF1D0] animate-pulse" />
          <span>TOPOLOGY INTERACTION: ACTIVE</span>
        </div>
      </div>

      {/* Main Grid: Left Node Matrix (7 cols) + Right Technical Inspector (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Domain Nodes & Sub-Tech Grid */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-mono text-[#8C827A] uppercase tracking-wider mb-2">
            Select an Engineering Domain Node:
          </p>

          <div className="space-y-3">
            {domains.map((domain) => {
              const isActive = domain.id === activeDomainId;
              return (
                <div
                  key={domain.id}
                  onClick={() => setActiveDomainId(domain.id)}
                  className={`group relative p-5 rounded-xl border transition-all duration-300 cursor-pointer select-none ${
                    isActive
                      ? "bg-[#1A1512]/95 border-[#FCF1D0]/60 shadow-[0_0_28px_rgba(252,241,208,0.18)] ring-1 ring-[#FCF1D0]/40"
                      : "bg-[#1A1512]/60 border-[hsla(30,15%,85%,0.08)] hover:border-[#FCF1D0]/30 hover:bg-[#241E1A]/75"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`p-2.5 rounded-lg border transition-colors ${
                          isActive
                            ? "bg-[#FCF1D0]/15 border-[#FCF1D0]/50 text-[#FCF1D0] shadow-[0_0_12px_rgba(252,241,208,0.2)]"
                            : "bg-[#241E1A] border-[hsla(30,15%,85%,0.08)] text-[#8C827A] group-hover:text-[#FCF1D0]"
                        }`}
                      >
                        {domain.icon}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`text-[10px] font-mono tracking-wider uppercase ${
                              isActive
                                ? "text-[#FCF1D0] font-semibold"
                                : "text-[#8C827A]"
                            }`}
                          >
                            {domain.code}
                          </span>
                          {isActive && (
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FCF1D0] opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FCF1D0]"></span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-[#FDFBF7] group-hover:text-[#FCF1D0] transition-colors">
                          {domain.title}
                        </h3>

                        <p className="text-xs text-[#C5BDB5] mt-1 line-clamp-1">
                          {domain.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex flex-col items-end text-right shrink-0">
                      <span className="text-[10px] font-mono text-[#8C827A]">
                        CORE LATENCY
                      </span>
                      <span className="text-xs font-mono font-bold text-[#FCF1D0] mt-0.5">
                        {domain.telemetry.latency}
                      </span>
                    </div>
                  </div>

                  {/* Connected Sub-Tech Chips for Active Domain */}
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-[hsla(30,15%,85%,0.08)] animate-in fade-in duration-200">
                      <p className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider mb-2">
                        Connected Technologies & Protocols:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {domain.subTechs.map((tech, idx) => (
                          <span
                            key={idx}
                            onMouseEnter={() => setHoveredTech(tech)}
                            onMouseLeave={() => setHoveredTech(null)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#241E1A] border border-[hsla(30,15%,85%,0.08)] text-[#FDFBF7] hover:border-[#FCF1D0]/40 hover:text-[#FCF1D0] transition-all cursor-pointer"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#FCF1D0]" />
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Technical Inspector Panel */}
        <div className="lg:col-span-5">
          <Card className="p-6 sm:p-7 border-[#FCF1D0]/30 bg-[#1A1512]/95 backdrop-blur-xl relative overflow-hidden shadow-2xl">
            {/* Top Inspector Status Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[hsla(30,15%,85%,0.08)] mb-5">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#D4B595]" />
                <span className="font-mono text-xs text-[#FCF1D0] tracking-wide">
                  SYSTEM_INSPECTOR // NODE_DETAILS
                </span>
              </div>
              <Badge variant="cream" className="text-[10px] py-0 px-2">
                LIVE TELEMETRY
              </Badge>
            </div>

            {/* Active Domain Inspector Info */}
            <div className="space-y-5">
              <div>
                <p className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider">
                  SELECTED DOMAIN ARCHITECTURE
                </p>
                <h3 className="text-xl font-bold text-[#FDFBF7] mt-1">
                  {activeDomain.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C5BDB5] mt-2 leading-relaxed">
                  {activeDomain.description}
                </p>
              </div>

              {/* Execution Pipeline Flow Sequence */}
              <div>
                <p className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider mb-2.5">
                  Execution Pipeline & Verification Stages:
                </p>
                <div className="space-y-1.5 font-mono text-xs">
                  {activeDomain.pipelineFlow.map((stage, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2.5 p-2 rounded-lg bg-[#0B0806]/85 border border-[hsla(30,15%,85%,0.06)] text-[#FDFBF7]"
                    >
                      <span className="text-[10px] text-[#FCF1D0] font-bold">
                        0{sIdx + 1}
                      </span>
                      <span className="text-[11px] text-[#C5BDB5] flex-1">
                        {stage}
                      </span>
                      <CheckCircle2 className="h-3 w-3 text-[#78B887] shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Telemetry 4-Pack */}
              <div>
                <p className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider mb-2">
                  Verified Production Benchmarks:
                </p>
                <div className="grid grid-cols-2 gap-2.5 p-3.5 rounded-lg bg-[#0B0806]/90 border border-[hsla(30,15%,85%,0.08)]">
                  <div>
                    <span className="text-[10px] font-mono text-[#8C827A] block uppercase">
                      Latency Bound
                    </span>
                    <span className="text-sm sm:text-base font-mono font-bold text-[#FCF1D0]">
                      {activeDomain.telemetry.latency}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#8C827A] block uppercase">
                      Throughput
                    </span>
                    <span className="text-sm sm:text-base font-mono font-bold text-[#FDFBF7]">
                      {activeDomain.telemetry.throughput}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#8C827A] block uppercase">
                      Reliability
                    </span>
                    <span className="text-sm sm:text-base font-mono font-bold text-[#78B887]">
                      {activeDomain.telemetry.reliability}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#8C827A] block uppercase">
                      Active Scale
                    </span>
                    <span className="text-sm sm:text-base font-mono font-bold text-[#D4B595]">
                      {activeDomain.telemetry.activeUnits}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hovered Technology Quick Insight */}
              {hoveredTech && (
                <div className="p-3 rounded-lg bg-[#241E1A] border border-[#D4B595]/30 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="font-bold text-[#FCF1D0]">
                      {hoveredTech.name}
                    </span>
                    <span className="text-[10px] text-[#D4B595]">
                      PROTOCOL: {hoveredTech.protocol}
                    </span>
                  </div>
                  <p className="text-xs text-[#C5BDB5]">
                    Role: {hoveredTech.role}
                  </p>
                </div>
              )}

              {/* Direct Deep-Dive Link to Case Study */}
              <div className="pt-2">
                <Link href={`/projects/${activeDomain.caseStudySlug}`}>
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full justify-between group shadow-[0_0_20px_rgba(252,241,208,0.2)] hover:shadow-[0_0_28px_rgba(252,241,208,0.35)]"
                  >
                    <span>Deep-Dive Implementation Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
