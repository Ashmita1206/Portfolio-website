"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  TrendingUp,
  MapPin,
  ChevronRight,
  Layers,
  Sparkles,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  technologies: string[];
}

export default function ExperienceTimeline() {
  const experiences: ExperienceItem[] = [
    {
      period: "2024 — PRESENT",
      role: "Lead AI Systems Engineer & Architect",
      company: "Autonomous Intelligence Systems Lab",
      location: "San Francisco, CA / Remote",
      type: "Full-Time",
      summary:
        "Directing architecture and deployment of decentralized autonomous agent swarms and deterministic consensus engines for high-assurance production automation.",
      achievements: [
        "Architected hierarchical planner-executor-critic coordination protocol synchronizing 250+ autonomous agents via Redis Streams blackboards.",
        "Engineered formal Byzantine state-rollback gates eliminating cascading hallucination loops across distributed agent DAG workflows.",
        "Optimized inter-agent message serialization protocol reducing overall inference token consumption by 42%.",
      ],
      metrics: [
        { label: "Consensus Accuracy", value: "99.4%" },
        { label: "Token Overhead Reduction", value: "-42%" },
        { label: "Dispatch Latency", value: "< 18ms" },
      ],
      technologies: [
        "LangGraph",
        "PyTorch",
        "Redis Streams",
        "Ray",
        "FastAPI",
        "CUDA 12",
        "WebSockets",
      ],
    },
    {
      period: "2023 — 2024",
      role: "Senior Machine Learning Systems Engineer",
      company: "Neural Multimodal Platforms",
      location: "San Francisco, CA",
      type: "Full-Time",
      summary:
        "Led engineering for real-time speech-to-speech multimodal RAG pipelines delivering conversational retrieval under human perceptual latency thresholds.",
      achievements: [
        "Built zero-copy streaming audio bridges integrating Whisper ASR with speculative cross-attention decoders for sub-150ms speech-to-speech grounding.",
        "Integrated dual-stage dense vector retrieval on Qdrant with custom HNSW reranking graph supporting 12,400 QPS at 96.8% factual recall.",
        "Constructed Go streaming server with custom UDP/WebRTC protocol handlers maintaining zero packet drop under peak cluster load.",
      ],
      metrics: [
        { label: "End-to-End Latency", value: "138ms p95" },
        { label: "Retrieval Scale", value: "12.4k QPS" },
        { label: "Grounded Recall", value: "96.8%" },
      ],
      technologies: [
        "Whisper ASR",
        "Qdrant",
        "WebRTC",
        "Llama-3",
        "Go",
        "TensorRT",
        "PyTorch",
      ],
    },
    {
      period: "2022 — 2023",
      role: "Distributed ML Infrastructure Engineer",
      company: "Frontier Scale Systems",
      location: "Seattle, WA",
      type: "Research & Eng",
      summary:
        "Designed and scaled fault-tolerant model evaluation harnesses benchmarking frontier LLM checkpoints across 50,000+ adversarial and safety stress vectors.",
      achievements: [
        "Engineered Ray cluster orchestration framework spanning 64x H100 GPUs delivering 4.8M tokens/sec sustained evaluation throughput.",
        "Implemented anomaly-trapping telemetry watchdog detecting CUDA out-of-memory faults and executing automatic sub-second worker pod failover.",
        "Standardized distributed adversarial evaluation suite adopted across 6 cross-functional model training teams.",
      ],
      metrics: [
        { label: "Eval Throughput", value: "4.8M tok/s" },
        { label: "Failover Speed", value: "< 1.5s" },
        { label: "Stress Test Vectors", value: "50k+" },
      ],
      technologies: [
        "Ray Core",
        "vLLM",
        "Apache Kafka",
        "Kubernetes",
        "Prometheus",
        "PostgreSQL",
      ],
    },
  ];

  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(30,15%,85%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FCF1D0] shadow-[0_0_8px_rgba(252,241,208,0.5)]"></span>
            <span className="font-mono text-xs text-[#D4B595] tracking-wider uppercase">
              // 05. CAREER TRAJECTORY & IMPACT
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Professional Engineering Trajectory
          </h2>
          <p className="mt-3 text-[#C5BDB5] text-base max-w-2xl leading-relaxed">
            A track record of engineering leadership, verified production metrics, and distributed systems architecture in high-velocity AI environments.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#8C827A] bg-[#1A1512]/90 border border-[hsla(30,15%,85%,0.08)] px-3 py-1.5 rounded-lg shadow-sm">
          <Briefcase className="h-3.5 w-3.5 text-[#FCF1D0]" />
          <span>PRODUCTION IMPACT VERIFIED</span>
        </div>
      </div>

      {/* Timeline Flow */}
      <div className="relative">
        {/* Glowing Vertical Guide Rail */}
        <div className="hidden lg:block absolute left-8 top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#FCF1D0]/40 via-[#D4B595]/20 to-transparent" />

        <div className="space-y-8 lg:space-y-10">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="relative lg:pl-20 transition-all duration-300"
              >
                {/* Node Milestone Indicator on Timeline Rail */}
                <div className="hidden lg:flex absolute left-6 top-8 -translate-x-1/2 items-center justify-center">
                  <div
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      isExpanded
                        ? "bg-[#FCF1D0] border-[#FCF1D0] shadow-[0_0_16px_rgba(252,241,208,0.6)]"
                        : "bg-[#1A1512] border-[#8C827A] hover:border-[#FCF1D0]"
                    }`}
                  />
                </div>

                <Card
                  onClick={() => setExpandedIndex(idx)}
                  className={`p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? "border-[#FCF1D0]/40 bg-[#1A1512]/95 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
                      : "border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/70 hover:border-[#FCF1D0]/25 hover:bg-[#241E1A]/80"
                  }`}
                >
                  {/* Top Bar: Dates, Type, Location */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#FCF1D0] bg-[#241E1A] px-2.5 py-1 rounded-md border border-[hsla(30,15%,85%,0.1)]">
                        {exp.period}
                      </span>
                      <Badge variant="amber" className="text-[10px]">
                        {exp.type}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#8C827A]">
                      <MapPin className="h-3.5 w-3.5 text-[#D4B595]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#FDFBF7] tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[#D4B595] mt-1 font-mono">
                      @ {exp.company}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-[#C5BDB5] leading-relaxed mb-6">
                    {exp.summary}
                  </p>

                  {/* Quantified Metrics 3-Pack */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 p-4 rounded-xl bg-[#0B0806]/85 border border-[hsla(30,15%,85%,0.08)]">
                    {exp.metrics.map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider block">
                          {m.label}
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-lg sm:text-xl font-mono font-bold text-[#FCF1D0]">
                            {m.value}
                          </span>
                          <TrendingUp className="h-3 w-3 text-[#78B887]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quantified Engineering Key Achievements */}
                  <div className="space-y-2.5 mb-6">
                    <p className="text-xs font-mono text-[#8C827A] uppercase tracking-wider">
                      Key Engineering Accomplishments:
                    </p>
                    {exp.achievements.map((item, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#C5BDB5] leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#78B887] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-4 border-t border-[hsla(30,15%,85%,0.08)] flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-mono text-[#8C827A] mr-2">
                      TECH STACK:
                    </span>
                    {exp.technologies.map((tech, tIdx) => (
                      <Badge
                        key={tIdx}
                        variant="outline"
                        className="text-[10px] py-0.5 px-2 text-[#C5BDB5] border-[hsla(30,15%,85%,0.12)] hover:border-[#FCF1D0]/40 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
