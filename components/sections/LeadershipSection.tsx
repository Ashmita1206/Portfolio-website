import React from "react";
import { portfolioData } from "@/content/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LeadershipSection() {
  const { leadership } = portfolioData;

  return (
    <section
      id="leadership"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24 bg-[#F4EDE3] border-y border-[#C9AA7A]/25"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <SectionHeading
          label={leadership.eyebrow}
          title={leadership.heading}
          className="mb-4"
        />
        <p className="max-w-[62ch] text-[15px] sm:text-[15.5px] text-[#5E534F] mb-9">
          {leadership.subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leadership.items.map((item) => (
            <article
              key={`${item.role}-${item.organization}`}
              className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-6 sm:p-7 editorial-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4EDE3] border border-[#C9AA7A]/30 text-[12px] font-semibold text-[#8A4E57]">
                    {item.focus}
                  </span>
                  <span className="text-[13px] font-semibold text-[#8A4E57] tabular-nums">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#241D1B] mb-1">
                  {item.role}
                </h3>
                <p className="text-[14px] font-semibold text-[#5E534F] mb-3">
                  {item.organization}
                </p>
                <p className="text-[14px] leading-relaxed text-[#5E534F]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
