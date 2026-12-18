import React from "react";
import { portfolioData } from "@/content/portfolio";

export default function AchievementsSection() {
  const { achievementsAndLeadership } = portfolioData;

  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 lg:py-24 bg-[#F4EDE3] border-y border-[#C9AA7A]/25"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <span className="block font-serif italic text-[20px] text-[#8A4E57] mb-1.5">
          {achievementsAndLeadership.eyebrow}
        </span>
        <h2 className="font-serif italic font-semibold text-[clamp(2.15rem,4.2vw,3.15rem)] tracking-[-0.02em] leading-[1.08] text-[#8A4E57] mb-9">
          {achievementsAndLeadership.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Achievements */}
          <div className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-7 sm:p-8 editorial-shadow">
            <h3 className="text-[19px] font-bold text-[#241D1B] mb-5">
              Achievements
            </h3>
            <div className="divide-y divide-[#C9AA7A]/22">
              {achievementsAndLeadership.achievements.map((item) => (
                <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-[15px] font-semibold text-[#241D1B] mb-0.5">
                    {item.title}
                  </p>
                  <p className="text-[13.5px] text-[#5E534F]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Responsibility */}
          <div className="rounded-[2rem] bg-[#FFFDF9] border border-[#C9AA7A]/36 p-7 sm:p-8 editorial-shadow">
            <h3 className="text-[19px] font-bold text-[#241D1B] mb-5">
              Leadership &amp; Responsibility
            </h3>
            <div className="divide-y divide-[#C9AA7A]/22">
              {achievementsAndLeadership.leadership.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="py-3.5 first:pt-0 last:pb-0"
                >
                  <p className="text-[15px] font-semibold text-[#241D1B] mb-0.5">
                    {item.role} &mdash; {item.organization}{" "}
                    <span className="font-medium text-[#8A4E57]">
                      ({item.period})
                    </span>
                  </p>
                  <p className="text-[13.5px] text-[#5E534F] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
