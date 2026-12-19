import React from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  className = "mb-8 sm:mb-10",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <span className="inline-flex items-center px-4 py-1.5 rounded-full fluted-rose-surface border border-[#E2C18A]/60 text-[#FFFDF9] font-serif italic font-semibold text-[16px] sm:text-[17px] tracking-[0.01em] shadow-[0_10px_24px_-12px_rgba(105,55,62,0.42)] mb-3.5">
        {label}
      </span>
      <h2 className="font-serif italic font-bold text-[clamp(2.3rem,4.5vw,3.35rem)] tracking-[-0.02em] leading-[1.08] text-[#8A4E57]">
        {title}
      </h2>
    </div>
  );
}
