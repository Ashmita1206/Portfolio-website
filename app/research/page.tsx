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
      title: "Adversarial Robustness and Defensive Distillation in Deep Neural Architectures",
      venue: "Centre of Excellence in AI, NSUT Research",
      year: "2025",
      status: "Published",
      abstract:
        "Empirical study examining model resilience under gradient-based evasion attacks and poison perturbations. Formulates defensive distillation pipelines and certified robustness envelopes for secure machine learning deployments.",
      link: "https://arxiv.org",
      tags: ["AI Security", "Adversarial ML", "NSUT CoE in AI", "PyTorch"],
    },
    {
      title: "Modular Low-Latency Speech-Processing and LLM Inference Pipelines for Offline Edge Runtimes",
      venue: "C-DOT Technical Research",
      year: "2026",
      status: "Under Review",
      abstract:
        "Explores acoustic streaming chunk optimization with Faster-Whisper coupled with quantized Qwen LLM intent parsing, delivering sub-200ms end-to-end voice comprehension on edge Linux hardware.",
      link: "https://arxiv.org",
      tags: ["Speech AI", "Faster-Whisper", "Qwen LLM", "C-DOT"],
    },
    {
      title: "Evaluating Vulnerability Vectors in Deep Learning Pipelines under Distributional Shift",
      venue: "AI Security Working Group Preprint",
      year: "2025",
      status: "Published",
      abstract:
        "Investigates automated stress testing harnesses evaluating vulnerability vectors across deep learning models undergoing adversarial noise and distributional data shifts.",
      link: "https://arxiv.org",
      tags: ["Model Security", "Robustness", "TensorFlow", "Scikit-learn"],
    },
    {
      title: "Deterministic Execution and Verification Envelopes for Voice-Driven System Automation",
      venue: "Technical Architecture Whitepaper",
      year: "2026",
      status: "Whitepaper",
      abstract:
        "Defines strict intent verification gates and state safety boundaries preventing ungrounded side-effects in autonomous voice-commanded OS and browser automation workflows.",
      link: "https://arxiv.org",
      tags: ["Voice Automation", "Linux Automation", "Verification", "ChromaDB"],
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
