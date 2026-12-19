"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "@/content/portfolio";
import { BrandSocialIcon } from "@/components/ui/TechIcon";

export default function ContactSection() {
  const { contact, name } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="scroll-mt-24 pt-16 sm:pt-20 pb-10">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-7">
        <div className="fluted-rose-surface rounded-[2rem] sm:rounded-[2.4rem] px-6 py-9 sm:px-12 sm:py-13 border-[1.5px] border-[#E2C18A]/65 shadow-[0_28px_60px_-22px_rgba(105,55,62,0.42)] text-[#FFFDF9] grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-end">
          <div>
            <span className="block font-serif italic text-[21px] text-[#FFFDF9]/85 mb-1.5">
              {contact.eyebrow}
            </span>
            <h2 className="font-serif italic font-bold text-[clamp(2.2rem,4.6vw,3.45rem)] tracking-[-0.02em] leading-[1.06] text-[#FFFDF9] mb-6">
              {contact.heading}
            </h2>

            <div className="inline-flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#FFFDF9] text-[#241D1B] text-[13.5px] sm:text-[14.5px] font-semibold shadow-[0_12px_26px_-10px_rgba(42,22,24,0.35)] hover:bg-[#FAF7F2] transition-colors"
              >
                {contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-[#FFFDF9]/45 bg-[#FFFDF9]/10 text-[#FFFDF9] hover:bg-[#FFFDF9]/20 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 items-start lg:items-end lg:text-right">
            <p className="text-[14.5px] text-[#FFFDF9]/92">{contact.location}</p>
            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              {contact.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} profile`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFFDF9]/44 bg-[#FFFDF9]/10 text-[#FFFDF9] text-[13px] font-medium hover:bg-[#FFFDF9]/20 transition-colors"
                >
                  <BrandSocialIcon id={link.id} className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-85" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="text-center mt-7 text-[13px] text-[#8C7F7A]">
          &copy; {new Date().getFullYear()} {name.full}
        </footer>
      </div>
    </section>
  );
}
