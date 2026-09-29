import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Activity,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { getProjectBySlug, getAllProjects } from "@/lib/projects";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Ashmita Goyal`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Return to Projects Navigation */}
      <div className="mb-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-[hsl(215,10%,45%)] hover:text-[hsl(185,85%,55%)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to All Case Studies
        </Link>
      </div>

      {/* 01. Hero Banner */}
      <header className="border-b border-[hsla(0,0%,100%,0.08)] pb-12 mb-12">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="teal">{project.category}</Badge>
          <span className="text-xs font-mono text-[hsl(215,10%,45%)]">
            SPECIFICATION // v1.4
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[hsl(210,20%,98%)] leading-tight">
          {project.title}
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-[hsl(215,12%,70%)] leading-relaxed max-w-3xl">
          {project.tagline}
        </p>

        {/* Action CTAs & Links */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <Button size="md">
                <ExternalLink className="h-4 w-4" /> Live Interactive Endpoint
              </Button>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="md">
                <GithubIcon className="h-4 w-4" /> Source Repository
              </Button>
            </a>
          )}
        </div>
      </header>

      {/* 02. Production Metrics & Benchmarks */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="h-4 w-4 text-[hsl(185,85%,55%)]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[hsl(185,85%,55%)]">
            Production Metrics & Verification
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {project.metrics.map((m, idx) => (
            <Card key={idx} className="p-5">
              <p className="text-xs font-mono text-[hsl(215,10%,45%)] uppercase tracking-wider">
                {m.label}
              </p>
              <p className="text-3xl font-mono font-bold text-[hsl(210,20%,98%)] mt-2">
                {m.value}
              </p>
              {m.trend && (
                <p className="text-[11px] font-mono text-[hsl(142,71%,45%)] mt-1">
                  ▲ verified under production stress
                </p>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* 03. Problem Statement & Context */}
      <section className="mb-16 space-y-4">
        <h2 className="text-2xl font-bold text-[hsl(210,20%,98%)]">
          01. Problem Formulation & Bottlenecks
        </h2>
        <Card className="p-6 sm:p-8 bg-[hsl(220,14%,10%)]/90 border-[hsla(0,0%,100%,0.08)]">
          <p className="text-base text-[hsl(215,12%,75%)] leading-relaxed">
            {project.problem}
          </p>
        </Card>
      </section>

      {/* 04. System Architecture */}
      <section className="mb-16 space-y-4">
        <h2 className="text-2xl font-bold text-[hsl(210,20%,98%)]">
          02. System Architecture & Protocol Design
        </h2>
        <Card className="p-6 sm:p-8 space-y-4 border-[hsla(0,0%,100%,0.08)]">
          <p className="text-base text-[hsl(215,12%,75%)] leading-relaxed">
            {project.architecture}
          </p>
          <div className="pt-4 border-t border-[hsla(0,0%,100%,0.06)] flex flex-wrap gap-2">
            <span className="text-xs font-mono text-[hsl(215,10%,45%)] py-1 mr-2">
              CORE TECHNOLOGIES:
            </span>
            {project.technologies.map((t, idx) => (
              <Badge key={idx} variant="outline">
                {t}
              </Badge>
            ))}
          </div>
        </Card>
      </section>

      {/* 05. Key Technical Challenges Solved */}
      <section className="mb-16 space-y-4">
        <h2 className="text-2xl font-bold text-[hsl(210,20%,98%)]">
          03. Technical Challenges & Edge Case Mitigation
        </h2>
        <div className="space-y-4">
          {project.challenges.map((challenge, idx) => (
            <Card key={idx} className="p-5 flex items-start gap-4 border-[hsla(0,0%,100%,0.08)]">
              <div className="p-2 rounded-lg bg-[hsl(185,85%,55%)]/10 text-[hsl(185,85%,55%)] shrink-0">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-mono text-[hsl(185,85%,55%)] mb-1">
                  CHALLENGE_0{idx + 1}
                </p>
                <p className="text-sm text-[hsl(215,12%,75%)] leading-relaxed">
                  {challenge}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 06. Results & Quantifiable Impact */}
      <section className="mb-16 space-y-4">
        <h2 className="text-2xl font-bold text-[hsl(210,20%,98%)]">
          04. Benchmark Results & Measurable Outcomes
        </h2>
        <Card className="p-6 sm:p-8 border-[hsl(142,71%,45%)]/30 bg-[hsl(220,14%,10%)]/90">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="h-6 w-6 text-[hsl(142,71%,45%)] shrink-0 mt-0.5" />
            <p className="text-base text-[hsl(210,20%,98%)] leading-relaxed">
              {project.results}
            </p>
          </div>
        </Card>
      </section>
    </article>
  );
}