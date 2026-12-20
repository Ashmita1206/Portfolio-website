"use client";

import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Globe,
  Star,
  X,
} from "lucide-react";
import { GitHubRepoItem } from "@/content/github-catalog";
import { TechIcon } from "@/components/ui/TechIcon";
import ProjectCardMedia, { getProjectStatusStyle } from "./ProjectCardMedia";

interface ProjectDetailModalProps {
  repo: GitHubRepoItem | null;
  onClose: () => void;
}

function formatMonthYear(iso: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/**
 * Accessible detail modal displaying curated project overview, problem statement,
 * features, architecture, verified technologies, GitHub link, and verified live demo.
 */
export default function ProjectDetailModal({
  repo,
  onClose,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!repo) return;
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
  }, [repo, onClose]);

  if (!repo) return null;

  const headingTitle = repo.displayTitle || repo.name;
  const updatedLabel = formatMonthYear(repo.updatedAt);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#241D1B]/68 backdrop-blur-sm flex items-center justify-center p-3.5 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/45 p-5 sm:p-7 shadow-[0_32px_70px_-20px_rgba(36,29,27,0.36)]"
      >
        {/* Top Meta & Close Button */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full border text-[11.5px] font-semibold tracking-[0.02em] ${getProjectStatusStyle(
                repo.status
              )}`}
            >
              {repo.status}
            </span>

            {repo.demoUrl ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/30 text-[11.5px] font-medium text-[#2F6841]">
                <Globe className="h-3 w-3" aria-hidden="true" />
                Deployed Live
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/30 text-[11.5px] font-medium text-[#8C7F7A]">
                <Code2 className="h-3 w-3" aria-hidden="true" />
                Source Repository
              </span>
            )}

            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/30 text-[11.5px] font-medium text-[#5E534F]">
              {repo.fork ? "Forked / Collaborative" : "Original Repository"}
            </span>

            {repo.stars > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/30 text-[11.5px] font-medium text-[#5E534F]">
                <Star className="h-3 w-3 text-[#C9AA7A]" aria-hidden="true" />
                {repo.stars}
              </span>
            )}

            {updatedLabel && (
              <span className="inline-flex items-center gap-1 text-[11.5px] text-[#8C7F7A] px-1">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {updatedLabel}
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
          repo={repo}
          className="aspect-[16/9] w-full rounded-[1.35rem] mb-5"
        />

        <div className="mb-4">
          <h3
            id="project-detail-title"
            className="font-serif italic font-bold text-[1.75rem] sm:text-[2.1rem] leading-[1.15] text-[#8A4E57]"
          >
            {headingTitle}
          </h3>
          {repo.displayTitle && repo.displayTitle !== repo.name && (
            <p className="text-[12.5px] font-medium text-[#8C7F7A] mt-0.5">
              Repository: Ashmita1206/{repo.name}
            </p>
          )}
        </div>

        {/* Overview */}
        <div className="mb-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-1.5">
            Project Overview
          </p>
          <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#4F4541]">
            {repo.overview ?? repo.description}
          </p>
        </div>

        {/* Problem Statement (when curated) */}
        {repo.problemStatement && (
          <div className="mb-5 rounded-[1.25rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-1.5">
              Problem Statement
            </p>
            <p className="text-[13.5px] leading-relaxed text-[#4F4541]">
              {repo.problemStatement}
            </p>
          </div>
        )}

        {/* Key Features & Architecture */}
        {(repo.features?.length || repo.architecture) && (
          <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {repo.features && repo.features.length > 0 && (
              <div className="rounded-[1.25rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-2">
                  Key Features
                </p>
                <ul className="space-y-2">
                  {repo.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-[13px] leading-relaxed text-[#4F4541]"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#A66770] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {repo.architecture && (
              <div className="rounded-[1.25rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-2">
                  Architecture & Design
                </p>
                <p className="text-[13px] leading-relaxed text-[#4F4541]">
                  {repo.architecture}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Categories & Verified Technology Stack */}
        <div className="mb-6 space-y-3">
          {repo.categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#8C7F7A] mr-1">
                Categories:
              </span>
              {repo.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-[11.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#F4EAEB] text-[#8A4E57] border border-[#DFC0C4]"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}

          {repo.technologies.length > 0 && (
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8C7F7A] mb-2">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {repo.technologies.map((tech) => (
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
          )}
        </div>

        <div className="pt-4 border-t border-[#C9AA7A]/28 flex flex-wrap items-center gap-3">
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#241D1B] text-[#FFFDF9] text-[13.5px] font-semibold hover:bg-[#8A4E57] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
          >
            <span>GitHub Repository</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {repo.demoUrl && (
            <a
              href={repo.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full fluted-rose-surface text-[#FFFDF9] text-[13.5px] font-semibold border border-[#E2C18A]/50 shadow-[0_10px_24px_-12px_rgba(105,55,62,0.5)] hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
