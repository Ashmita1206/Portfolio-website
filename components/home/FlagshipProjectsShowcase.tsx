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
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(30,15%,85%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FCF1D0] shadow-[0_0_8px_rgba(252,241,208,0.5)]"></span>
            <span className="font-mono text-xs text-[#D4B595] tracking-wider uppercase">
              // 03. FLAGSHIP CASE STUDIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Production AI & Systems Engineering
          </h2>
          <p className="mt-3 text-[#C5BDB5] text-base max-w-2xl leading-relaxed">
            Selected engineering architectures solving hard problems in multi-agent consensus, real-time multimodal inference, and distributed model evaluation.
          </p>
        </div>

        <Link href="/projects">
          <Button variant="secondary" size="md" className="group">
            View All Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#FCF1D0]" />
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Card
            key={project.id}
            className="flex flex-col justify-between p-6 sm:p-8 relative overflow-hidden group hover:border-[#FCF1D0]/35 transition-all duration-300"
          >
            {/* Subtle Warm Bronze/Cream Backlight */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FCF1D0]/10 transition-colors" />

            <div>
              {/* Category & Index */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <Badge variant="amber">{project.category}</Badge>
                <span className="font-mono text-xs text-[#8C827A]">
                  0{index + 1} // 0{projects.length}
                </span>
              </div>

              {/* Title */}
              <Link href={`/projects/${project.slug}`}>
                <h3 className="text-xl sm:text-2xl font-bold text-[#FDFBF7] group-hover:text-[#FCF1D0] transition-colors leading-snug">
                  {project.title}
                </h3>
              </Link>

              {/* Tagline */}
              <p className="mt-3 text-sm text-[#C5BDB5] leading-relaxed line-clamp-3">
                {project.tagline}
              </p>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 my-6 p-4 rounded-lg bg-[#0B0806]/85 border border-[hsla(30,15%,85%,0.08)]">
                {project.metrics.slice(0, 2).map((metric, mIdx) => (
                  <div key={mIdx}>
                    <p className="text-[10px] font-mono text-[#8C827A] uppercase tracking-wider">
                      {metric.label}
                    </p>
                    <p className="text-lg font-mono font-bold text-[#FDFBF7] mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.technologies.slice(0, 5).map((tech, tIdx) => (
                  <Badge key={tIdx} variant="outline" className="text-[10px] py-0.5 px-2 text-[#C5BDB5] border-[hsla(30,15%,85%,0.12)]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[hsla(30,15%,85%,0.08)] flex items-center justify-between">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#FCF1D0] hover:underline transition-colors"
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
                    className="text-[#8C827A] hover:text-[#FCF1D0] transition-colors"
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
                    className="text-[#8C827A] hover:text-[#FCF1D0] transition-colors"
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
