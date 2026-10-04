"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  ExternalLink,
  Download,
  ArrowUpRight,
  Sparkles,
  BookmarkCheck,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  status: "Published" | "Under Review" | "Whitepaper";
  abstract: string;
  keyFinding: string;
  tags: string[];
  pdfUrl: string;
  externalUrl?: string;
  bibtexKey: string;
}

export default function PublicationsSection() {
  const publications: Publication[] = [
    {
      id: "pub-01",
      title:
        "Consensus Protocols for Asynchronous Multi-Agent Swarms under Adversarial Byzantine Noise",
      venue: "Preprint / ArXiv",
      year: "2026",
      status: "Published",
      abstract:
        "Proposes a modified Raft-based state machine replication protocol optimized for LLM agents communicating over high-latency networks with dynamic node dropouts, ensuring deterministic state rollback under adversarial prompt injections.",
      keyFinding:
        "Maintains 99.4% swarm task consistency with < 18ms dispatch latency across 250+ concurrent agents.",
      tags: ["Agentic AI", "Distributed Systems", "Consensus", "LangGraph"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2026consensus",
    },
    {
      id: "pub-02",
      title:
        "Speculative Cross-Attention Decoders for Real-Time Multimodal Voice Grounding",
      venue: "Conference on Neural Systems",
      year: "2025",
      status: "Under Review",
      abstract:
        "Investigates early-fusion acoustic prosody embedding techniques combined with speculative drafting to compress speech-to-speech interaction latency below human conversational thresholds.",
      keyFinding:
        "Achieves 138ms p95 end-to-end speech-to-speech latency with a 4.2x decoding speedup over autoregressive baselines.",
      tags: ["Multimodal RAG", "Speech Models", "Speculative Decoding", "CUDA"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2025speculative",
    },
    {
      id: "pub-03",
      title:
        "Elastic Distributed Checkpointing and Anomaly Trapping in Large Language Model Benchmark Pipelines",
      venue: "IEEE Systems Journal Preprint",
      year: "2025",
      status: "Published",
      abstract:
        "A resilient evaluation framework eliminating GPU under-utilization during batch safety scoring across heterogeneous cluster nodes via zero-copy state snapshots and preemptive node eviction traps.",
      keyFinding:
        "Sustains 4.8M tokens/sec evaluation throughput across 64x H100 clusters with sub-1.5s automatic failover recovery.",
      tags: ["Distributed ML", "Ray / vLLM", "Cluster Infra", "Evaluation"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2025elastic",
    },
    {
      id: "pub-04",
      title:
        "Formal State Rollback Bounds for Autonomous LLM Tool-Execution in Production",
      venue: "Systems Architecture Whitepaper",
      year: "2025",
      status: "Whitepaper",
      abstract:
        "Defines mathematical safety boundaries and deterministic rollback envelopes preventing catastrophic cascading side-effects in real-world tool execution and external API mutation environments.",
      keyFinding:
        "Guarantees zero unrecoverable state mutations across 50,000+ continuous synthetic test vectors.",
      tags: ["Safety Bounds", "Tool Execution", "Rollback Engines", "Security"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2025rollback",
    },
  ];

  return (
    <section id="publications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(30,15%,85%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FCF1D0] shadow-[0_0_8px_rgba(252,241,208,0.5)]"></span>
            <span className="font-mono text-xs text-[#D4B595] tracking-wider uppercase">
              // 06. RESEARCH & TECHNICAL WRITING
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Research Papers & Architectural Whitepapers
          </h2>
          <p className="mt-3 text-[#C5BDB5] text-base max-w-2xl leading-relaxed">
            Rigorous peer-reviewed publications and formal engineering preprints pushing the boundaries of distributed agent consensus, speculative inference, and benchmark reliability.
          </p>
        </div>

        <Link href="/research">
          <Button variant="secondary" size="md" className="group">
            All Publications
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FCF1D0]" />
          </Button>
        </Link>
      </div>

      {/* Publications Grid (2x2 Matrix) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {publications.map((pub, idx) => (
          <Card
            key={pub.id}
            className="flex flex-col justify-between p-6 sm:p-8 hover:border-[#FCF1D0]/35 transition-all duration-300 group"
          >
            <div>
              {/* Status & Venue Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      pub.status === "Published"
                        ? "cream"
                        : pub.status === "Under Review"
                        ? "amber"
                        : "default"
                    }
                    className="text-[10px]"
                  >
                    {pub.status}
                  </Badge>
                  <span className="text-xs font-mono text-[#8C827A]">
                    {pub.venue} • {pub.year}
                  </span>
                </div>

                <span className="font-mono text-xs text-[#8C827A]">
                  0{idx + 1}
                </span>
              </div>

              {/* Title */}
              <a
                href={pub.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group-hover:text-[#FCF1D0] transition-colors"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#FDFBF7] leading-snug">
                  {pub.title}
                </h3>
              </a>

              {/* Abstract */}
              <p className="mt-3 text-xs sm:text-sm text-[#C5BDB5] leading-relaxed line-clamp-3">
                {pub.abstract}
              </p>

              {/* Key Empirical Finding Box */}
              <div className="my-5 p-3.5 rounded-lg bg-[#0B0806]/85 border border-[hsla(30,15%,85%,0.08)]">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#D4B595] uppercase tracking-wider mb-1">
                  <BookmarkCheck className="h-3 w-3 text-[#FCF1D0]" />
                  <span>Key Empirical Finding:</span>
                </div>
                <p className="text-xs font-mono text-[#FDFBF7] leading-relaxed">
                  {pub.keyFinding}
                </p>
              </div>

              {/* Research Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {pub.tags.map((tag, tIdx) => (
                  <Badge
                    key={tIdx}
                    variant="outline"
                    className="text-[10px] py-0.5 px-2 text-[#C5BDB5] border-[hsla(30,15%,85%,0.12)]"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[hsla(30,15%,85%,0.08)] flex items-center justify-between">
              <a
                href={pub.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#FCF1D0] hover:underline transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                Read Document (PDF)
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={pub.externalUrl || pub.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-md hover:bg-[#241E1A] text-[#8C827A] hover:text-[#FCF1D0] transition-colors"
                  title="Open External Paper Link"
                  aria-label={`Open external link for ${pub.title}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
