import React from "react";
import Image from "next/image";
import {
  GitHubRepoItem,
  ProjectStatus,
  ProjectVisualTheme,
} from "@/content/github-catalog";

export function getProjectStatusStyle(status: ProjectStatus): string {
  switch (status) {
    case "Completed":
      return "bg-[#E9F3EC] text-[#2F6841] border-[#B6D7C0]";
    case "In Progress":
      return "bg-[#FBF3E4] text-[#8B6020] border-[#E6CE9E]";
    case "Experimental":
      return "bg-[#F4EAEB] text-[#8A4E57] border-[#DFC0C4]";
    case "Archived":
      return "bg-[#EDE8E2] text-[#6E635E] border-[#D4CBC2]";
  }
}

interface ProjectCardMediaProps {
  repo: GitHubRepoItem;
  className?: string;
}

/**
 * Renders either the repository's verified cover screenshot or a cohesive Crema Marfil / Dusty Rose visual preview.
 */
export default function ProjectCardMedia({
  repo,
  className = "aspect-[16/9] w-full rounded-[1.25rem]",
}: ProjectCardMediaProps) {
  const theme: ProjectVisualTheme = repo.visualTheme ?? "default";
  const bgMap: Record<ProjectVisualTheme, string> = {
    buddy: "bg-gradient-to-br from-[#F7F0E6] to-[#EAD9CB]",
    healthsphere: "bg-gradient-to-br from-[#F5EAEC] to-[#E8D2D5]",
    "money-mentor": "bg-gradient-to-br from-[#F7F1E4] to-[#E6D8C2]",
    stackit: "bg-gradient-to-br from-[#F0E8E2] to-[#DFCBC7]",
    "ai-ml": "bg-gradient-to-br from-[#F6ECEE] to-[#E9D3D6]",
    web: "bg-gradient-to-br from-[#F6F0E7] to-[#EAE0D1]",
    data: "bg-gradient-to-br from-[#F3EEE6] to-[#E2D6C5]",
    tools: "bg-gradient-to-br from-[#F2EAE6] to-[#E3D3CE]",
    default: "bg-gradient-to-br from-[#F6EFE6] to-[#EBDAD8]",
  };

  if (repo.coverImage) {
    return (
      <div
        className={`relative overflow-hidden border border-[#C9AA7A]/28 bg-[#F4EDE3] ${className}`}
      >
        <Image
          src={repo.coverImage}
          alt={repo.coverAlt ?? `${repo.displayTitle ?? repo.name} preview`}
          fill
          loading="lazy"
          unoptimized={repo.coverImage.startsWith("http")}
          sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 360px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center border border-[#C9AA7A]/25 overflow-hidden px-4 ${bgMap[theme]} ${className}`}
    >
      <div className="w-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {theme === "buddy" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="26"
              y="18"
              width="268"
              height="114"
              rx="22"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <circle
              cx="88"
              cy="75"
              r="28"
              fill="#A66770"
              fillOpacity="0.1"
              stroke="#A66770"
              strokeOpacity="0.45"
            />
            <path
              d="M68 75 Q78 52 88 75 T108 75"
              stroke="#8A4E57"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect x="134" y="48" width="132" height="12" rx="6" fill="#EDE2D4" />
            <rect x="134" y="68" width="104" height="10" rx="5" fill="#F4ECE1" />
            <rect
              x="134"
              y="88"
              width="76"
              height="14"
              rx="7"
              fill="#A66770"
              fillOpacity="0.22"
            />
          </svg>
        )}

        {theme === "healthsphere" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="26"
              y="18"
              width="268"
              height="114"
              rx="22"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <rect
              x="44"
              y="36"
              width="84"
              height="78"
              rx="16"
              fill="#F7ECEE"
              stroke="#A66770"
              strokeOpacity="0.3"
            />
            <path
              d="M58 75 H69 L75 58 L84 92 L91 75 H112"
              stroke="#8A4E57"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="144" y="42" width="124" height="14" rx="7" fill="#EFE4E5" />
            <rect x="144" y="66" width="96" height="10" rx="5" fill="#F5EDEE" />
            <rect
              x="144"
              y="88"
              width="112"
              height="16"
              rx="8"
              fill="#A66770"
              fillOpacity="0.16"
            />
          </svg>
        )}

        {theme === "money-mentor" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="26"
              y="18"
              width="268"
              height="114"
              rx="22"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <path
              d="M54 102 L106 78 L152 86 L204 48 L266 56"
              stroke="#A66770"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="204" cy="48" r="5.5" fill="#A66770" />
            <circle cx="266" cy="56" r="4.5" fill="#C9AA7A" />
            <rect x="52" y="34" width="84" height="12" rx="6" fill="#EDE3D5" />
          </svg>
        )}

        {theme === "stackit" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="34"
              y="24"
              width="252"
              height="44"
              rx="14"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.6"
            />
            <circle cx="58" cy="46" r="10" fill="#A66770" fillOpacity="0.24" />
            <rect x="78" y="40" width="136" height="12" rx="6" fill="#EDE2D9" />
            <rect
              x="34"
              y="80"
              width="252"
              height="44"
              rx="14"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.45"
            />
            <circle cx="58" cy="102" r="10" fill="#C9AA7A" fillOpacity="0.35" />
            <rect x="78" y="96" width="166" height="12" rx="6" fill="#EFE7DF" />
          </svg>
        )}

        {theme === "ai-ml" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="28"
              y="20"
              width="264"
              height="110"
              rx="20"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <circle cx="88" cy="75" r="22" fill="#F7ECEE" stroke="#A66770" strokeWidth="1.6" />
            <circle cx="88" cy="75" r="8" fill="#A66770" fillOpacity="0.35" />
            <path d="M110 75H150M150 75L182 52M150 75L182 98" stroke="#A66770" strokeWidth="1.7" />
            <rect x="186" y="40" width="84" height="22" rx="11" fill="#F4EDE3" stroke="#C9AA7A" strokeOpacity="0.4" />
            <rect x="186" y="88" width="84" height="22" rx="11" fill="#A66770" fillOpacity="0.16" />
          </svg>
        )}

        {theme === "data" && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="28"
              y="20"
              width="264"
              height="110"
              rx="20"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <rect x="58" y="86" width="26" height="26" rx="6" fill="#C9AA7A" fillOpacity="0.55" />
            <rect x="96" y="68" width="26" height="44" rx="6" fill="#A66770" fillOpacity="0.45" />
            <rect x="134" y="54" width="26" height="58" rx="6" fill="#A66770" fillOpacity="0.78" />
            <rect x="172" y="40" width="90" height="12" rx="6" fill="#EDE3D6" />
            <rect x="172" y="60" width="68" height="10" rx="5" fill="#F3ECE3" />
          </svg>
        )}

        {(theme === "web" || theme === "tools" || theme === "default") && (
          <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[265px] h-auto">
            <rect
              x="28"
              y="20"
              width="264"
              height="110"
              rx="20"
              fill="#FFFDF9"
              stroke="#C9AA7A"
              strokeOpacity="0.55"
            />
            <circle cx="52" cy="40" r="4" fill="#A66770" fillOpacity="0.5" />
            <circle cx="66" cy="40" r="4" fill="#C9AA7A" fillOpacity="0.5" />
            <rect x="86" y="35" width="174" height="10" rx="5" fill="#F1E9DF" />
            <rect
              x="48"
              y="56"
              width="74"
              height="56"
              rx="14"
              fill="#A66770"
              fillOpacity="0.12"
              stroke="#A66770"
              strokeOpacity="0.32"
            />
            <rect x="136" y="60" width="128" height="12" rx="6" fill="#EAE0D5" />
            <rect x="136" y="80" width="100" height="10" rx="5" fill="#F3ECE3" />
            <rect x="136" y="98" width="70" height="12" rx="6" fill="#A66770" fillOpacity="0.2" />
          </svg>
        )}
      </div>
    </div>
  );
}
