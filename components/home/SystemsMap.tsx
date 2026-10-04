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
      id: "agentic-ai",
      title: "Agentic AI & Swarm Consensus",
      code: "DOMAIN_01 // AGENTIC_SWARMS",
      tagline: "Decentralized autonomous multi-agent coordination protocol",
      description:
        "Architectures combining hierarchical planner-executor-critic loops, dynamic state machine consensus, and Redis Streams blackboard synchronization to prevent cyclic hallucination cascades.",
      icon: <Network className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Task Decomposition & Semantic Partitioning",
        "Dynamic Role Partitioning & DAG Compilation",
        "State Consensus Verification & Byzantine Filter",
        "Deterministic State Rollback Engine",
      ],
      telemetry: {
        latency: "18ms",
        throughput: "250+ Agents",
        reliability: "99.4%",
        activeUnits: "16 Clusters",
      },
      subTechs: [
        { name: "LangGraph", role: "State Graph Engine", protocol: "DAG Flow" },
        { name: "Redis Streams", role: "Blackboard Memory", protocol: "Pub/Sub" },
        { name: "FastAPI", role: "Async Protocol Gateway", protocol: "HTTP/2" },
        { name: "PyTorch", role: "Policy Fine-Tuning", protocol: "CUDA 12" },
        { name: "Vector Memory", role: "Dynamic Ephemeral Store", protocol: "Cosine" },
        { name: "WebSockets", role: "Inter-Agent Broadcast", protocol: "WSS" },
      ],
      caseStudySlug: "agent-swarm-orchestrator",
      caseStudyTitle: "Autonomous Agent Swarm Orchestrator",
    },
    {
      id: "multimodal-rag",
      title: "Multimodal Voice & Visual RAG",
      code: "DOMAIN_02 // MULTIMODAL_RAG",
      tagline: "Sub-150ms speech-to-speech neural retrieval pipeline",
      description:
        "Zero-copy streaming audio bridges integrating Whisper ASR with speculative cross-attention decoders and dual-stage dense vector indices for human-parity conversational grounding.",
      icon: <Radio className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Sliding Audio Windows (60ms chunks)",
        "Dense Visual/Audio Embeddings Projection",
        "Cross-Attention Reranking & Vector Retrieval",
        "Speculative Autoregressive Token Decode",
      ],
      telemetry: {
        latency: "138ms p95",
        throughput: "12.4k QPS",
        reliability: "96.8%",
        activeUnits: "32 GPU Cores",
      },
      subTechs: [
        { name: "Qdrant", role: "HNSW Vector Index", protocol: "gRPC" },
        { name: "WebRTC", role: "Zero-Latency Audio Bridge", protocol: "UDP/RTP" },
        { name: "Whisper ASR", role: "Streaming Speech Encoder", protocol: "CUDA" },
        { name: "Llama-3", role: "Speculative Token Generation", protocol: "PagedAttention" },
        { name: "Go Engine", role: "Zero-Copy Streaming Server", protocol: "TCP Stream" },
        { name: "PyTorch", role: "Cross-Modal Projection", protocol: "TensorRT" },
      ],
      caseStudySlug: "multimodal-rag-engine",
      caseStudyTitle: "Multimodal Real-Time Voice RAG Engine",
    },
    {
      id: "distributed-eval",
      title: "Distributed ML Systems & Evaluation",
      code: "DOMAIN_03 // DISTRIBUTED_EVAL",
      tagline: "Fault-tolerant evaluation harness across frontier checkpoints",
      description:
        "Elastic evaluation orchestrator atop Ray and vLLM benchmarking frontier models across 50,000+ safety, reasoning, and adversarial stress vectors with sub-second failover recovery.",
      icon: <Cpu className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Kafka Test Case Streaming Queue",
        "Ray Distributed Evaluation Workers",
        "Continuous Telemetry Traps & Anomaly Filters",
        "State Snapshot Snapshotting & Failover",
      ],
      telemetry: {
        latency: "< 1.5s Failover",
        throughput: "4.8M tok/s",
        reliability: "94.2%",
        activeUnits: "64x H100 Nodes",
      },
      subTechs: [
        { name: "Ray Core", role: "Elastic Task Scheduling", protocol: "ZeroMQ" },
        { name: "vLLM", role: "High-Throughput Inference", protocol: "vLLM Engine" },
        { name: "Apache Kafka", role: "Adversarial Test Streaming", protocol: "Kafka Wire" },
        { name: "Kubernetes", role: "Self-Healing Worker Pods", protocol: "K8s API" },
        { name: "Prometheus", role: "GPU Kernel Traps", protocol: "Metrics HTTP" },
        { name: "PostgreSQL", role: "Benchmark Results Matrix", protocol: "SQL/TLS" },
      ],
      caseStudySlug: "distributed-eval-pipeline",
      caseStudyTitle: "Distributed ML Model Evaluation Pipeline",
    },
    {
      id: "runtime-interfaces",
      title: "Inference Infrastructure & WebGL Runtimes",
      code: "DOMAIN_04 // INTERFACES_RUNTIME",
      tagline: "High-throughput responsive intelligence & 3D client runtimes",
      description:
        "Production frontend architectures and edge serving systems built with Next.js 16 App Router, custom Three.js WebGL topologies, and streaming protocol adapters guaranteeing Core Web Vitals LCP < 1.0s.",
      icon: <Layers className="h-5 w-5 text-[#FCF1D0]" />,
      pipelineFlow: [
        "Next.js 16 Server Component Stream",
        "Client R3F Shader Topology Graph",
        "Edge Streaming Protocol Adapters",
        "Lenis Physics Inertial Smooth Scroll",
      ],
      telemetry: {
        latency: "< 50ms INP",
        throughput: "60 FPS Shaders",
        reliability: "99.98%",
        activeUnits: "Global Edge CDN",
      },
      subTechs: [
        { name: "Next.js 16", role: "App Router Server Components", protocol: "React 19" },
        { name: "Three.js / R3F", role: "3D Neural Topology Canvas", protocol: "WebGL 2.0" },
        { name: "Tailwind CSS", role: "Luxury Dark Brown Theme Tokens", protocol: "CSS Variables" },
        { name: "TypeScript 5", role: "Strict Type Verification", protocol: "ESNext" },
        { name: "Docker", role: "Multi-Arch Containerization", protocol: "OCI Spec" },
        { name: "Lenis", role: "Hardware-Accelerated Physics", protocol: "RAF Loop" },
      ],
      caseStudySlug: "agent-swarm-orchestrator",
      caseStudyTitle: "View System Implementations",
    },
  ];

  const [activeDomainId, setActiveDomainId] = useState<string>("agentic-ai");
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
