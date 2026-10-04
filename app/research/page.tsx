import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export const metadata = {
  title: "Research & Publications | Ashmita Goyal",
  description: "Peer-reviewed publications, whitepapers, and technical preprints on autonomous agents and multimodal retrieval.",
};

export default function ResearchPage() {
  const papers = [
    {
      title: "Consensus Protocols for Asynchronous Multi-Agent Swarms under Adversarial Byzantine Noise",
      venue: "Preprint / ArXiv",
      year: "2026",
      status: "Published",
      abstract:
        "Proposes a modified Raft-based state machine replication protocol optimized for LLM agents communicating over high-latency networks with dynamic node dropouts.",
      link: "https://arxiv.org",
      tags: ["Agentic AI", "Distributed Systems", "Consensus"],
    },
    {
      title: "Speculative Cross-Attention Decoders for Real-Time Multimodal Voice Grounding",
      venue: "Conference on Neural Systems (Submission)",
      year: "2025",
      status: "Under Review",
      abstract:
        "Investigates early-fusion acoustic prosody embedding techniques combined with speculative drafting to compress speech-to-speech interaction latency below human conversational thresholds.",
      link: "https://arxiv.org",
      tags: ["Multimodal RAG", "Speech Models", "Inference Optimization"],
    },
    {
      title: "Elastic Distributed Checkpointing and Anomaly Trapping in Large Language Model Benchmark Pipelines",
      venue: "IEEE Systems Journal Preprint",
      year: "2025",
      status: "Published",
      abstract:
        "A resilient evaluation framework eliminating GPU under-utilization during batch safety scoring across heterogeneous cluster nodes.",
      link: "https://arxiv.org",
      tags: ["Distributed ML", "Ray / vLLM", "Cluster Infra"],
    },
    {
      title: "Formal State Rollback Bounds for Autonomous LLM Tool-Execution in Production",
      venue: "Systems Architecture Whitepaper",
      year: "2025",
      status: "Whitepaper",
      abstract:
        "Defines mathematical safety boundaries and deterministic rollback envelopes preventing catastrophic cascading side-effects in real-world tool execution environments.",
      link: "https://arxiv.org",
      tags: ["Safety Bounds", "Tool Execution", "Rollback Engines"],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#8C827A] hover:text-[#FCF1D0] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to System Overview
        </Link>
      </div>

      <header className="border-b border-[hsla(30,15%,85%,0.08)] pb-10 mb-12">
        <Badge variant="amber" className="mb-4">
          // 04. RESEARCH & WHITE PAPERS
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
          Technical Publications & Preprints
        </h1>
        <p className="mt-4 text-lg text-[#C5BDB5] leading-relaxed max-w-3xl">
          Formal engineering research examining distributed multi-agent consensus, speculative inference acceleration, and model evaluation reliability.
        </p>
      </header>

      <div className="space-y-6">
        {papers.map((paper, idx) => (
          <Card key={idx} className="p-6 sm:p-8 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85 hover:border-[#FCF1D0]/35 transition-all">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Badge variant={paper.status === "Published" ? "cream" : "amber"}>{paper.status}</Badge>
                <span className="text-xs font-mono text-[#8C827A]">
                  {paper.venue} • {paper.year}
                </span>
              </div>
              <a
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FCF1D0] hover:underline"
              >
                Read Paper <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#FDFBF7] leading-snug">
              {paper.title}
            </h2>

            <p className="mt-3 text-sm text-[#C5BDB5] leading-relaxed">
              {paper.abstract}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[hsla(30,15%,85%,0.06)]">
              {paper.tags.map((tag, tIdx) => (
                <Badge key={tIdx} variant="outline" className="text-[10px] text-[#C5BDB5] border-[hsla(30,15%,85%,0.12)]">
                  {tag}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
