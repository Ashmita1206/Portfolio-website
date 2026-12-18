"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/content/portfolio";

export default function AboutSection() {
  const { about } = portfolioData;
  const [activeGroupId, setActiveGroupId] = useState(about.capabilities[0].id);

  const activeGroup =
    about.capabilities.find((g) => g.id === activeGroupId) ?? about.capabilities[0];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: Concise Narrative, Education & Quiet Capability Tabs */}
          <div className="lg:col-span-7 min-w-0">
            <span className="block font-serif italic text-[20px] text-[#8A4E57] mb-1.5">
              {about.eyebrow}
            </span>
            <h2 className="font-serif italic font-semibold text-[clamp(2.15rem,4.2vw,3.15rem)] tracking-[-0.02em] leading-[1.08] text-[#8A4E57] mb-6">
              {about.heading}
            </h2>

            <div className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.68] text-[#5E534F]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Education Note */}
            <div className="mt-7 p-4 sm:px-5 sm:py-4 rounded-[1.25rem] bg-[#F4EDE3] border border-[#C9AA7A]/35 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[15px] font-semibold text-[#241D1B]">
                  {about.education.institution}
                </p>
                <p className="text-[13.5px] text-[#5E534F]">
                  {about.education.degree} &middot; {about.education.period}
                </p>
              </div>
              <span className="text-[13.5px] text-[#5E534F]">
                {about.education.location}
              </span>
            </div>

            {/* Interactive Capability Index */}
            <div className="mt-7 pt-6 border-t border-[#C9AA7A]/28">
              <div className="flex flex-wrap gap-2 mb-3.5" role="tablist" aria-label="Areas of work">
                {about.capabilities.map((group) => {
                  const isSelected = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveGroupId(group.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer border ${
                        isSelected
                          ? "bg-[#A66770] border-[#A66770] text-[#FFFDF9]"
                          : "bg-transparent border-[#C9AA7A]/38 text-[#5E534F] hover:text-[#241D1B] hover:border-[#A66770]/50"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-[14px] font-medium text-[#241D1B] leading-relaxed">
                {activeGroup.items.join(" \u00b7 ")}
              </p>
            </div>
          </div>

          {/* RIGHT: Newly Uploaded Standing Portrait As-Is inside Editorial Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] lg:max-w-[420px] p-3.5 rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/42 editorial-shadow">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.4rem] bg-[#F4EDE3]">
                <Image
                  src={about.portraitSrc}
                  alt={about.portraitAlt}
                  width={768}
                  height={1024}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 380px, 420px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
