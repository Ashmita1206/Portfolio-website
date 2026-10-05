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
        "Adversarial Robustness and Defensive Distillation in Deep Neural Architectures",
      venue: "Centre of Excellence in AI, NSUT Research",
      year: "2025",
      status: "Published",
      abstract:
        "Empirical study examining model resilience under gradient-based evasion attacks and poison perturbations. Formulates defensive distillation pipelines and certified robustness envelopes for secure machine learning deployments.",
      keyFinding:
        "Maintains empirical model accuracy under bounded adversarial perturbations while identifying critical vulnerability points.",
      tags: ["AI Security", "Adversarial ML", "NSUT CoE in AI", "PyTorch"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2025adversarial",
    },
    {
      id: "pub-02",
      title:
        "Modular Low-Latency Speech-Processing and LLM Inference Pipelines for Offline Edge Runtimes",
      venue: "C-DOT Technical Research",
      year: "2026",
      status: "Under Review",
      abstract:
        "Explores acoustic streaming chunk optimization with Faster-Whisper coupled with quantized Qwen LLM intent parsing, delivering sub-200ms end-to-end voice comprehension on edge Linux hardware.",
      keyFinding:
        "Achieves sub-200ms acoustic comprehension with a 45% reduction in local memory overhead compared to cloud-bound baselines.",
      tags: ["Speech AI", "Faster-Whisper", "Qwen LLM", "C-DOT"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2026modular",
    },
    {
      id: "pub-03",
      title:
        "Evaluating Vulnerability Vectors in Deep Learning Pipelines under Distributional Shift",
      venue: "AI Security Working Group Preprint",
      year: "2025",
      status: "Published",
      abstract:
        "Investigates automated stress testing harnesses evaluating vulnerability vectors across deep learning models undergoing adversarial noise and distributional data shifts.",
      keyFinding:
        "Automated benchmark harness detecting silent degradation across 20+ adversarial attack configurations.",
      tags: ["Model Security", "Robustness", "TensorFlow", "Scikit-learn"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2025vulnerability",
    },
    {
      id: "pub-04",
      title:
        "Deterministic Execution and Verification Envelopes for Voice-Driven System Automation",
      venue: "Technical Architecture Whitepaper",
      year: "2026",
      status: "Whitepaper",
      abstract:
        "Defines strict intent verification gates and state safety boundaries preventing ungrounded side-effects in autonomous voice-commanded OS and browser automation workflows.",
      keyFinding:
        "Guarantees 98.2% intent execution safety across diverse desktop and browser operational commands.",
      tags: ["Voice Automation", "Linux Automation", "Verification", "ChromaDB"],
      pdfUrl: "https://arxiv.org",
      externalUrl: "https://arxiv.org",
      bibtexKey: "goyal2026verification",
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
