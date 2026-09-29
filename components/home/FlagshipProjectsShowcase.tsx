import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Project } from "@/lib/projects";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface FlagshipProjectsShowcaseProps {
  projects: Project[];
}

export default function FlagshipProjectsShowcase({ projects }: FlagshipProjectsShowcaseProps) {
  return (
    <section id="flagship-projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(0,0%,100%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[hsl(185,85%,55%)] shadow-[0_0_8px_hsl(185,85%,55%)]"></span>
            <span className="font-mono text-xs text-[hsl(185,85%,55%)] tracking-wider uppercase">
              // 04. FLAGSHIP CASE STUDIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[hsl(210,20%,98%)]">
            Production AI & Systems Engineering
          </h2>
          <p className="mt-3 text-[hsl(215,12%,70%)] text-base max-w-2xl leading-relaxed">
            Selected engineering architectures solving hard problems in multi-agent consensus, real-time multimodal inference, and distributed model evaluation.
          </p>
        </div>

        <Link href="/projects">
          <Button variant="secondary" size="md" className="group">
            View All Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[hsl(185,85%,55%)]" />
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card
            key={project.id}
            className="flex flex-col justify-between p-6 sm:p-8 relative overflow-hidden group hover:border-[hsla(185,85%,55%,0.35)] transition-all duration-300"
          >
            {/* Subtle Electric Cyan Backlight */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[hsl(185,85%,55%)]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[hsl(185,85%,55%)]/10 transition-colors" />

            <div>
              {/* Category & Index */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <Badge variant="teal">{project.category}</Badge>
                <span className="font-mono text-xs text-[hsl(215,10%,45%)]">
                  0{index + 1} // 0{projects.length}
                </span>
              </div>

              {/* Title */}
              <Link href={`/projects/${project.slug}`}>
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(210,20%,98%)] group-hover:text-[hsl(185,85%,55%)] transition-colors leading-snug">
                  {project.title}
                </h3>
              </Link>

              {/* Tagline */}
              <p className="mt-3 text-sm text-[hsl(215,12%,70%)] leading-relaxed line-clamp-3">
                {project.tagline}
              </p>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 my-6 p-4 rounded-lg bg-[hsl(220,15%,7%)]/80 border border-[hsla(0,0%,100%,0.06)]">
                {project.metrics.slice(0, 2).map((metric, mIdx) => (
                  <div key={mIdx}>
                    <p className="text-[10px] font-mono text-[hsl(215,10%,45%)] uppercase tracking-wider">
                      {metric.label}
                    </p>
                    <p className="text-lg font-mono font-bold text-[hsl(210,20%,98%)] mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.technologies.slice(0, 5).map((tech, tIdx) => (
                  <Badge key={tIdx} variant="outline" className="text-[10px] py-0.5 px-2">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[hsla(0,0%,100%,0.06)] flex items-center justify-between">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[hsl(185,85%,55%)] hover:underline transition-colors"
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
                    title="View GitHub Repository"
                    aria-label={`View GitHub Repository for ${project.title}`}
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
                    title="Live Endpoint / Demo"
                    aria-label={`Live Demo for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
