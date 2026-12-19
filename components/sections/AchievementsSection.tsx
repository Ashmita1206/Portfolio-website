"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink, Maximize2, X } from "lucide-react";
import { portfolioData, AchievementEntry } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AchievementsSection() {
  const { achievements } = portfolioData;
  const [selectedCert, setSelectedCert] = useState<AchievementEntry | null>(null);

  return (
    <section id="achievements" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <SectionHeading
          label={achievements.eyebrow}
          title={achievements.heading}
          className="mb-4"
        />
        <p className="max-w-[62ch] text-[15px] sm:text-[15.5px] text-[#5E534F] mb-9">
          {achievements.subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.items.map((item) => (
            <article
              key={item.id}
              className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-5 sm:p-6 editorial-shadow flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div>
                {/* Certificate Slot: Renders real scan when provided, or a clean Crema Marfil crest frame */}
                {item.certificateImage ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    className="group relative w-full aspect-[16/9] rounded-[1.25rem] overflow-hidden border border-[#C9AA7A]/35 bg-[#F4EDE3] mb-5 cursor-pointer block"
                    aria-label={`View certificate for ${item.title}`}
                  >
                    <Image
                      src={item.certificateImage}
                      alt={`${item.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 92vw, 540px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF9]/92 border border-[#C9AA7A]/40 text-[11.5px] font-semibold text-[#241D1B]">
                      <Maximize2 className="h-3 w-3 text-[#8A4E57]" />
                      View
                    </span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-[1.2rem] bg-gradient-to-r from-[#F6EFE6] to-[#F4EAEB] border border-[#C9AA7A]/30 mb-5">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/40 text-[#8A4E57]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8A4E57]">
                        {item.category}
                      </span>
                    </div>
                    {item.date && (
                      <span className="text-[12.5px] font-medium text-[#5E534F] tabular-nums">
                        {item.date}
                      </span>
                    )}
                  </div>
                )}

                <h3 className="text-[18.5px] sm:text-[19.5px] font-bold tracking-[-0.015em] text-[#241D1B] mb-1">
                  {item.title}
                </h3>
                <p className="text-[13.5px] font-semibold text-[#8A4E57] mb-2.5">
                  {item.issuer}
                </p>
                <p className="text-[14px] leading-relaxed text-[#5E534F]">
                  {item.detail}
                </p>
              </div>

              {item.verificationUrl && (
                <div className="pt-4 mt-4 border-t border-[#C9AA7A]/22">
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8A4E57] hover:text-[#241D1B] transition-colors"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Image Lightbox (when certificate images are attached) */}
      {selectedCert?.certificateImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate preview`}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-[#241D1B]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-[1.75rem] bg-[#FFFDF9] p-4 sm:p-6 border border-[#C9AA7A]/50 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h4 className="text-base font-bold text-[#241D1B]">
                  {selectedCert.title}
                </h4>
                <p className="text-xs text-[#5E534F]">{selectedCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="h-9 w-9 rounded-full border border-[#C9AA7A]/40 inline-flex items-center justify-center text-[#241D1B] hover:bg-[#F4EDE3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F4EDE3]">
              <Image
                src={selectedCert.certificateImage}
                alt={selectedCert.title}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
