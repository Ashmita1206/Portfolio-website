"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, Globe, X } from "lucide-react";
import { ProjectEntry } from "@/content/portfolio";
import { TechIcon } from "@/components/ui/TechIcon";
import ProjectCardMedia, { getProjectStatusStyle } from "./ProjectCardMedia";

interface ProjectDetailModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full project highlights, tech stack, repository, and live demo details.
 */
export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#241D1B]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/45 p-5 sm:p-7 shadow-[0_32px_70px_-20px_rgba(36,29,27,0.35)]"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full border text-[11.5px] font-semibold tracking-[0.02em] ${getProjectStatusStyle(
                project.status
              )}`}
            >
              {project.status}
            </span>
            {project.demoUrl && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/30 text-[11.5px] font-medium text-[#2F6841]">
                <Globe className="h-3 w-3" aria-hidden="true" />
                Deployed Live
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="h-9 w-9 shrink-0 rounded-full border border-[#C9AA7A]/40 inline-flex items-center justify-center text-[#241D1B] hover:bg-[#F4EDE3] hover:border-[#A66770]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ProjectCardMedia
          project={project}
          className="aspect-[16/9] w-full rounded-[1.35rem] mb-5"
        />

        <h3
          id="project-detail-title"
          className="font-serif italic font-bold text-[1.75rem] sm:text-[2rem] leading-[1.15] text-[#8A4E57] mb-3"
        >
          {project.title}
        </h3>

        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4F4541] mb-5">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6 rounded-[1.25rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-2.5">
              Project Highlights
            </p>
            <ul className="space-y-2">
              {project.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#4F4541]"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#A66770] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8C7F7A] mb-2.5">
            Technology Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-full bg-[#F4EDE3] text-[#241D1B] border border-[#C9AA7A]/28"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#C9AA7A]/28 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#241D1B] text-[#FFFDF9] text-[13.5px] font-semibold hover:bg-[#8A4E57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
          >
            <span>GitHub Repository</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full fluted-rose-surface text-[#FFFDF9] text-[13.5px] font-semibold border border-[#E2C18A]/50 shadow-[0_10px_24px_-12px_rgba(105,55,62,0.5)] hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
