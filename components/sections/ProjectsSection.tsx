import React from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, ProjectEntry } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";

function ProjectArtwork({ theme }: { theme: ProjectEntry["visualTheme"] }) {
  const bgMap: Record<ProjectEntry["visualTheme"], string> = {
    buddy: "bg-gradient-to-br from-[#F7F0E6] to-[#EAD9CB]",
    healthsphere: "bg-gradient-to-br from-[#F5EAEC] to-[#E8D2D5]",
    "money-mentor": "bg-gradient-to-br from-[#F7F1E4] to-[#E6D8C2]",
    stackit: "bg-gradient-to-br from-[#F0E8E2] to-[#DFCBC7]",
  };

  return (
    <div
      aria-hidden="true"
      className={`h-[180px] sm:h-[192px] rounded-[1.35rem] mb-5 flex items-center justify-center border border-[#C9AA7A]/25 overflow-hidden px-4 ${bgMap[theme]}`}
    >
      {theme === "buddy" && (
        <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[300px] h-auto">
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
        <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[300px] h-auto">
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
        <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[300px] h-auto">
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
        <svg viewBox="0 0 320 150" fill="none" className="w-full max-w-[300px] h-auto">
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
    </div>
  );
}

export default function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <SectionHeading label={projects.eyebrow} title={projects.heading} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.items.map((project) => (
            <article
              key={project.id}
              className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-4 sm:p-5 pb-6 editorial-shadow flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <ProjectArtwork theme={project.visualTheme} />

                <div className="px-2">
                  <h3 className="text-[19.5px] sm:text-[20.5px] font-bold tracking-[-0.02em] text-[#241D1B] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#5E534F] mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full bg-[#F4EDE3] text-[#5E534F] border border-[#C9AA7A]/25"
                      >
                        <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-2 pt-3.5 border-t border-[#C9AA7A]/25 flex flex-wrap items-center gap-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#241D1B] hover:text-[#8A4E57] transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
