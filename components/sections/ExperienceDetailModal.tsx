"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Layers,
  MapPin,
  X,
} from "lucide-react";
import { ExperienceEntry } from "@/content/portfolio";
import { TechIcon } from "@/components/ui/TechIcon";
import { OrganizationLogo } from "./OrganizationBrand";

interface ExperienceDetailModalProps {
  experience: ExperienceEntry | null;
  onClose: () => void;
}

/**
 * Large, structured modal displaying complete internship workstreams,
 * dedicated tools & technologies with icons, skills learned, and supporting resources.
 */
export default function ExperienceDetailModal({
  experience,
  onClose,
}: ExperienceDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!experience) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      prevFocused?.focus();
    };
  }, [experience, onClose]);

  if (!experience) return null;

  const hasSupportingAssets =
    Boolean(experience.organizationUrl) ||
    Boolean(experience.certificateUrl) ||
    Boolean(experience.certificateImage) ||
    Boolean(experience.resources && experience.resources.length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#241D1B]/68 backdrop-blur-sm flex items-center justify-center p-3.5 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/45 p-5 sm:p-8 shadow-[0_34px_80px_-20px_rgba(36,29,27,0.38)]"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C9AA7A]/28">
          <div className="flex items-start gap-4">
            <OrganizationLogo brandKey={experience.brandKey} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#8A4E57] mb-1">
                <span className="tabular-nums px-2.5 py-0.5 rounded-full bg-[#F4EAEB] border border-[#DFC0C4]">
                  {experience.period}
                </span>
                {experience.department && (
                  <span className="text-[#5E534F]">{experience.department}</span>
                )}
                {experience.location && (
                  <span className="inline-flex items-center gap-1 text-[#8C7F7A] font-medium">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {experience.location}
                  </span>
                )}
              </div>

              <h3
                id="experience-detail-title"
                className="font-serif italic font-bold text-[1.75rem] sm:text-[2.15rem] leading-[1.1] text-[#8A4E57]"
              >
                {experience.role}
              </h3>
              <p className="text-[15.5px] font-semibold text-[#241D1B] mt-0.5">
                {experience.organization}
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close experience details"
            className="h-10 w-10 shrink-0 rounded-full border border-[#C9AA7A]/40 inline-flex items-center justify-center text-[#241D1B] hover:bg-[#F4EDE3] hover:border-[#A66770] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66770]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Summary & Verified Responsibilities */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-5">
          <div className="rounded-[1.5rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-5">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-2.5">
              Work Performed & Responsibilities
            </p>
            <p className="text-[14.5px] leading-relaxed text-[#4F4541] mb-3.5">
              {experience.summary}
            </p>
            <ul className="space-y-2.5">
              {experience.highlights.map((bullet) => (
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

          <div className="rounded-[1.5rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-5">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-2.5">
              Skills & Learnings
            </p>
            <ul className="space-y-2.5">
              {experience.skillsDeveloped.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#4F4541]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C9AA7A] shrink-0"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dedicated Workstreams / Projects Completed */}
        {experience.workStreams && experience.workStreams.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3.5">
              <Layers className="h-4 w-4 text-[#8A4E57]" aria-hidden="true" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57]">
                Projects & Core Work Areas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experience.workStreams.map((stream) => (
                <div
                  key={stream.id}
                  className="rounded-[1.5rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 p-5 shadow-[0_12px_30px_-16px_rgba(72,48,42,0.12)] flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-[16.5px] font-bold tracking-[-0.015em] text-[#241D1B]">
                      {stream.title}
                    </h4>
                    {stream.subtitle && (
                      <p className="text-[12.5px] font-semibold text-[#8A4E57] mt-0.5 mb-2.5">
                        {stream.subtitle}
                      </p>
                    )}
                    <p className="text-[13.5px] leading-relaxed text-[#5E534F] mb-3">
                      {stream.overview}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                      {stream.implemented.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-relaxed text-[#4F4541]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#A66770] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {stream.learnings && stream.learnings.length > 0 && (
                      <div className="mb-4 rounded-xl bg-[#FAF7F2] border border-[#C9AA7A]/22 px-3 py-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C7F7A] mb-1">
                          Technical Learnings
                        </p>
                        {stream.learnings.map((l) => (
                          <p key={l} className="text-[12.5px] text-[#5E534F]">
                            {l}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {stream.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full bg-[#F4EDE3] text-[#241D1B] border border-[#C9AA7A]/25"
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    {(stream.repoUrl || stream.demoUrl) && (
                      <div className="pt-2.5 border-t border-[#C9AA7A]/22 flex flex-wrap gap-4">
                        {stream.repoUrl && (
                          <a
                            href={stream.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#241D1B] hover:text-[#8A4E57] transition-colors"
                          >
                            <span>Related Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {stream.demoUrl && (
                          <a
                            href={stream.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dedicated Tools & Technologies Area */}
        <div className="mt-6 rounded-[1.5rem] bg-[#FAF7F2] border border-[#C9AA7A]/28 p-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A4E57] mb-3">
            Tools & Technologies Used
          </p>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 text-[12.5px] font-medium px-3 py-1.5 rounded-full bg-[#FFFDF9] text-[#241D1B] border border-[#C9AA7A]/35 shadow-[0_4px_10px_-6px_rgba(72,48,42,0.12)]"
              >
                <TechIcon name={tech} className="h-4 w-4 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Supporting Links, Certificate Slot & Editable Resource Note */}
        {(hasSupportingAssets || experience.editableNote) && (
          <div className="mt-6 pt-5 border-t border-[#C9AA7A]/28 space-y-4">
            {experience.certificateImage && (
              <div className="rounded-[1.25rem] border border-[#C9AA7A]/35 bg-[#F4EDE3] p-3">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#8A4E57] mb-2">
                  Verified Certificate
                </p>
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#FFFDF9]">
                  <Image
                    src={experience.certificateImage}
                    alt={`${experience.organizationShort} internship certificate`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            )}

            {hasSupportingAssets && (
              <div className="flex flex-wrap items-center gap-3">
                {experience.organizationUrl && (
                  <a
                    href={experience.organizationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/40 text-[13px] font-semibold text-[#241D1B] hover:border-[#A66770] hover:text-[#8A4E57] transition-colors"
                  >
                    <span>Organization Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {experience.certificateUrl && (
                  <a
                    href={experience.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/40 text-[13px] font-semibold text-[#8A4E57] hover:border-[#A66770] transition-colors"
                  >
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {experience.resources?.map((res) => (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/40 text-[13px] font-semibold text-[#241D1B] hover:border-[#A66770] hover:text-[#8A4E57] transition-colors"
                  >
                    <span>{res.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {experience.editableNote && (
              <p className="text-[12px] text-[#8C7F7A]">{experience.editableNote}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
