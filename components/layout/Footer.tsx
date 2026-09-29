"use client";

import Link from "next/link";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="border-t border-[hsla(0,0%,100%,0.08)] bg-[hsl(220,15%,7%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-[hsl(215,10%,45%)] text-sm">
          {/* Identity & Status */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="h-7 w-7 bg-[hsl(220,12%,14%)] border border-[hsla(0,0%,100%,0.08)] flex items-center justify-center text-[hsl(185,85%,55%)] font-mono font-bold text-xs rounded">
                AG
              </div>
              <span className="text-[hsl(210,20%,98%)] font-medium text-sm">Ashmita Goyal</span>
            </div>
            <p className="text-xs text-[hsl(215,12%,70%)] leading-relaxed">
              AI/ML Engineer & Systems Architect building autonomous agent swarms and multimodal intelligence.
            </p>
            <div className="flex items-center space-x-2 pt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(142,71%,45%)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(142,71%,45%)]"></span>
              </span>
              <span className="text-xs font-mono text-[hsl(215,10%,45%)]">All systems operational</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h3 className="text-[hsl(210,20%,98%)] font-mono text-xs uppercase tracking-wider">
              Navigation
            </h3>
            <div className="flex flex-col space-y-1.5 text-xs font-mono">
              <Link href="/" className="hover:text-[hsl(185,85%,55%)] transition-colors">
                // 01. Home
              </Link>
              <Link href="/projects" className="hover:text-[hsl(185,85%,55%)] transition-colors">
                // 02. Projects
              </Link>
              <Link href="/about" className="hover:text-[hsl(185,85%,55%)] transition-colors">
                // 03. About
              </Link>
              <Link href="/research" className="hover:text-[hsl(185,85%,55%)] transition-colors">
                // 04. Research
              </Link>
            </div>
          </div>

          {/* Case Studies */}
          <div className="space-y-2">
            <h3 className="text-[hsl(210,20%,98%)] font-mono text-xs uppercase tracking-wider">
              Flagship Case Studies
            </h3>
            <div className="flex flex-col space-y-1.5 text-xs">
              <Link
                href="/projects/agent-swarm-orchestrator"
                className="hover:text-[hsl(185,85%,55%)] transition-colors"
              >
                Autonomous Agent Swarm
              </Link>
              <Link
                href="/projects/multimodal-rag-engine"
                className="hover:text-[hsl(185,85%,55%)] transition-colors"
              >
                Multimodal Voice RAG
              </Link>
              <Link
                href="/projects/distributed-eval-pipeline"
                className="hover:text-[hsl(185,85%,55%)] transition-colors"
              >
                Distributed ML Evaluation
              </Link>
            </div>
          </div>

          {/* Social Links & Contact */}
          <div className="space-y-2">
            <h3 className="text-[hsl(210,20%,98%)] font-mono text-xs uppercase tracking-wider">
              Connect & Verify
            </h3>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://github.com/Ashmita1206"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[hsl(220,14%,10%)] border border-[hsla(0,0%,100%,0.08)] text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] hover:border-[hsl(185,85%,55%)]/40 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/Ashmita1206"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[hsl(220,14%,10%)] border border-[hsla(0,0%,100%,0.08)] text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] hover:border-[hsl(185,85%,55%)]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/Ashmita1206"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[hsl(220,14%,10%)] border border-[hsla(0,0%,100%,0.08)] text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] hover:border-[hsl(185,85%,55%)]/40 transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs font-mono text-[hsl(215,10%,45%)] pt-2">
              Node latency: 14ms (p99)
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[hsla(0,0%,100%,0.06)] mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-[hsl(215,10%,45%)]">
          <p>&copy; {new Date().getFullYear()} Ashmita Goyal. All rights reserved.</p>
          <p className="font-mono text-[11px] mt-2 sm:mt-0 text-[hsl(215,10%,35%)]">
            ENGINEERED WITH NEXT.JS 16 & THREE.JS
          </p>
        </div>
      </div>
    </footer>
  );
}