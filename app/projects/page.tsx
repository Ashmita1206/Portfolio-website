import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, ArrowLeft } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { getAllProjects } from "@/lib/projects";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Projects & Architectures | Ashmita Goyal",
  description: "Production case studies in Agentic AI, Multimodal RAG pipelines, and Distributed ML systems.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Breadcrumb / Return */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to System Overview
        </Link>
      </div>

      {/* Header */}
      <div className="border-b border-[hsla(0,0%,100%,0.08)] pb-8 mb-12">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2 w-2 rounded-full bg-[hsl(185,85%,55%)] shadow-[0_0_8px_hsl(185,85%,55%)]"></span>
          <span className="font-mono text-xs text-[hsl(185,85%,55%)] tracking-wider uppercase">
            // ALL ARCHITECTURES & SYSTEMS
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(210,20%,98%)]">
          Engineering Case Studies
        </h1>
        <p className="mt-3 text-[hsl(215,12%,70%)] text-base max-w-3xl leading-relaxed">
          Comprehensive technical deep dives featuring problem formulations, architectural diagrams, benchmark latency distributions, and verifiable production metrics.
        </p>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <Card
            key={project.id}
            className="flex flex-col justify-between p-6 sm:p-8 hover:border-[hsla(185,85%,55%,0.35)] transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <Badge variant="teal">{project.category}</Badge>
                <span className="font-mono text-xs text-[hsl(215,10%,45%)]">
                  REF: 0{idx + 1}
                </span>
              </div>

              <Link href={`/projects/${project.slug}`}>
                <h2 className="text-xl font-bold text-[hsl(210,20%,98%)] hover:text-[hsl(185,85%,55%)] transition-colors">
                  {project.title}
                </h2>
              </Link>

              <p className="mt-3 text-sm text-[hsl(215,12%,70%)] leading-relaxed">
                {project.tagline}
              </p>

              <div className="grid grid-cols-2 gap-3 my-6 p-3.5 rounded-lg bg-[hsl(220,15%,7%)]/80 border border-[hsla(0,0%,100%,0.06)]">
                {project.metrics.slice(0, 2).map((m, mIdx) => (
                  <div key={mIdx}>
                    <p className="text-[10px] font-mono text-[hsl(215,10%,45%)] uppercase tracking-wider">
                      {m.label}
                    </p>
                    <p className="text-base font-mono font-bold text-[hsl(210,20%,98%)] mt-0.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.technologies.map((t, tIdx) => (
                  <Badge key={tIdx} variant="outline" className="text-[10px]">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[hsla(0,0%,100%,0.06)] flex items-center justify-between">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[hsl(185,85%,55%)] hover:underline"
              >
                Deep-Dive Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[hsl(215,10%,45%)] hover:text-[hsl(210,20%,98%)] transition-colors"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
