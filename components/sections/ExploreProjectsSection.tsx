"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Code2, Globe, Search, Star } from "lucide-react";
import {
  GitHubRepoItem,
  ProjectCategory,
  ProjectStatus,
} from "@/content/github-catalog";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "AI/ML",
  "Web Development",
  "Backend",
  "Data Science",
  "Tools",
  "Other",
];

const STATUSES: ("All" | ProjectStatus)[] = [
  "All",
  "Completed",
  "In Progress",
  "Research/Experimental",
  "Archived",
];

interface ExploreProjectsSectionProps {
  initialRepos: GitHubRepoItem[];
  source: "live-github" | "verified-snapshot";
}

function formatMonthYear(iso: string) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function statusBadgeStyle(status: ProjectStatus) {
  switch (status) {
    case "Completed":
      return "bg-[#E9F3EC] text-[#2F6841] border-[#B6D7C0]";
    case "In Progress":
      return "bg-[#FBF3E4] text-[#8B6020] border-[#E6CE9E]";
    case "Research/Experimental":
      return "bg-[#F4EAEB] text-[#8A4E57] border-[#DFC0C4]";
    case "Archived":
      return "bg-[#EDE8E2] text-[#6E635E] border-[#D4CBC2]";
  }
}

function mapLanguageForIcon(language: string): string {
  if (language === "Jupyter Notebook") return "Python";
  if (language === "TSQL") return "SQL";
  return language;
}

export default function ExploreProjectsSection({
  initialRepos,
  source,
}: ExploreProjectsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | ProjectStatus>("All");
  const [onlyOriginal, setOnlyOriginal] = useState(false);
  const [onlyDeployed, setOnlyDeployed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialRepos.filter((repo) => {
      if (selectedCategory !== "All" && repo.category !== selectedCategory) return false;
      if (selectedStatus !== "All" && repo.status !== selectedStatus) return false;
      if (onlyOriginal && repo.fork) return false;
      if (onlyDeployed && !repo.demoUrl) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.category.toLowerCase().includes(q) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [initialRepos, searchQuery, selectedCategory, selectedStatus, onlyOriginal, onlyDeployed]);

  const isFiltering =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All" ||
    selectedStatus !== "All" ||
    onlyOriginal ||
    onlyDeployed;

  const visibleRepos = showAll || isFiltering ? filteredRepos : filteredRepos.slice(0, 6);
  const liveCount = initialRepos.filter((r) => Boolean(r.demoUrl)).length;

  return (
    <section
      id="explore"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#F4EDE3] border-y border-[#C9AA7A]/25"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <SectionHeading
              label="Explore My Work"
              title="All GitHub Repositories"
              className="mb-3"
            />
            <p className="max-w-[62ch] text-[15px] text-[#5E534F]">
              Browse {initialRepos.length} public repositories synced with GitHub ({liveCount} deployed live, others available as source code) — filter by discipline, status, or keyword.
            </p>
          </div>
          <span className="text-[12px] font-medium text-[#8C7F7A] shrink-0">
            {source === "live-github" ? "Synced via GitHub API" : "Verified GitHub Catalog"}
          </span>
        </div>

        {/* Search & Filters */}
        <div className="rounded-[1.75rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-4 sm:p-5 editorial-shadow mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="h-4 w-4 text-[#8C7F7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories by name, language, or keyword..."
                aria-label="Search GitHub repositories"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[14px] text-[#241D1B] placeholder:text-[#8C7F7A] focus:outline-none focus:border-[#A66770]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E534F] px-3 py-1.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyOriginal}
                  onChange={(e) => setOnlyOriginal(e.target.checked)}
                  className="accent-[#A66770] cursor-pointer"
                />
                <span>Original Only</span>
              </label>

              <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E534F] px-3 py-1.5 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyDeployed}
                  onChange={(e) => setOnlyDeployed(e.target.checked)}
                  className="accent-[#A66770] cursor-pointer"
                />
                <span>Deployed Live</span>
              </label>

              <select
                aria-label="Filter by project status"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value as "All" | ProjectStatus)
                }
                className="px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[13px] font-medium text-[#241D1B] focus:outline-none focus:border-[#A66770] cursor-pointer"
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st === "All" ? "All Statuses" : st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#A66770] border-[#A66770] text-[#FFFDF9]"
                      : "bg-[#FAF7F2] border-[#C9AA7A]/35 text-[#5E534F] hover:text-[#241D1B] hover:border-[#A66770]/50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Repository Grid */}
        {visibleRepos.length === 0 ? (
          <div className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-10 text-center">
            <p className="text-[16px] font-semibold text-[#241D1B] mb-2">
              No repositories match the current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedStatus("All");
                setOnlyOriginal(false);
                setOnlyDeployed(false);
              }}
              className="mt-2 px-4 py-2 rounded-full bg-[#A66770] text-[#FFFDF9] text-[13px] font-semibold hover:bg-[#8A4E57] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleRepos.map((repo) => (
              <article
                key={repo.name}
                className="rounded-[1.75rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-5 sm:p-6 editorial-shadow flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Status + Deployment Distinction */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeStyle(repo.status)}`}
                    >
                      {repo.status}
                    </span>

                    {repo.demoUrl ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2F6841]">
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        Deployed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8C7F7A]">
                        <Code2 className="h-3 w-3" aria-hidden="true" />
                        Source Only
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#241D1B] break-words">
                      {repo.name}
                    </h3>
                    {repo.fork && (
                      <span className="text-[10.5px] font-medium text-[#8C7F7A] shrink-0">
                        Fork
                      </span>
                    )}
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-[#5E534F] mb-4 line-clamp-3">
                    {repo.description}
                  </p>
                </div>

                <div>
                  {/* Language + Category + Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5E534F] mb-3.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/25 font-medium text-[#241D1B]">
                        <TechIcon
                          name={mapLanguageForIcon(repo.language)}
                          className="h-3 w-3 shrink-0"
                        />
                        {repo.language}
                      </span>
                      <span className="text-[11.5px] text-[#8C7F7A]">
                        {repo.category}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2.5 text-[11.5px] text-[#8C7F7A]">
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      )}
                      {repo.updatedAt && <span>{formatMonthYear(repo.updatedAt)}</span>}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="pt-3 border-t border-[#C9AA7A]/22 flex items-center gap-4">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#241D1B] hover:text-[#8A4E57] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {repo.demoUrl && (
                      <a
                        href={repo.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Expand / Collapse */}
        {!isFiltering && filteredRepos.length > 6 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-2.5 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/45 text-[13.5px] font-semibold text-[#241D1B] hover:border-[#A66770] hover:text-[#8A4E57] transition-colors shadow-[0_8px_20px_-12px_rgba(72,48,42,0.16)] cursor-pointer"
            >
              {showAll
                ? "Show fewer repositories"
                : `Show all ${filteredRepos.length} repositories`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
