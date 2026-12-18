import React from "react";
import { portfolioData } from "@/content/portfolio";

export default function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 lg:py-24 bg-[#F4EDE3] border-y border-[#C9AA7A]/25"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <span className="block font-serif italic text-[20px] text-[#8A4E57] mb-1.5">
          {experience.eyebrow}
        </span>
        <h2 className="font-serif italic font-semibold text-[clamp(2.15rem,4.2vw,3.15rem)] tracking-[-0.02em] leading-[1.08] text-[#8A4E57] mb-9">
          {experience.heading}
        </h2>

        <div className="relative pl-7 sm:pl-9 flex flex-col gap-5 sm:gap-6">
          {/* Hairline vertical guide */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-[#A66770] via-[#C9AA7A] to-[#C9AA7A]/20"
          />

          {experience.items.map((item) => (
            <article
              key={`${item.organization}-${item.period}`}
              className="relative p-6 sm:p-7 rounded-[1.75rem] bg-[#FFFDF9] border border-[#C9AA7A]/35 editorial-shadow grid grid-cols-1 md:grid-cols-[225px_1fr] gap-4 md:gap-7 items-start"
            >
              {/* Milestone dot */}
              <span
                aria-hidden="true"
                className="absolute -left-7 sm:-left-9 top-8 w-[15px] h-[15px] rounded-full bg-[#FAF7F2] border-[3px] border-[#A66770]"
              />

              <div>
                <p className="text-[13px] font-semibold text-[#8A4E57] tabular-nums mb-1">
                  {item.period}
                </p>
                <p className="text-[15px] font-semibold text-[#241D1B]">
                  {item.organization}
                </p>
              </div>

              <div>
                <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.02em] text-[#241D1B] mb-2">
                  {item.role}
                </h3>
                <ul className="space-y-2 text-[14.5px] text-[#5E534F]">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx} className="relative pl-4">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] w-[5px] h-[5px] rounded-full bg-[#C9AA7A]"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
