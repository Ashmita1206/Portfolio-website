import React from "react";
import { ExperienceBrandKey } from "@/content/portfolio";

interface OrganizationLogoProps {
  brandKey: ExperienceBrandKey;
  size?: "sm" | "md" | "lg";
}

/**
 * Architectural crest / monogram logo tailored to each internship organization.
 */
export function OrganizationLogo({ brandKey, size = "md" }: OrganizationLogoProps) {
  const sizeClass =
    size === "lg"
      ? "h-14 w-14 rounded-2xl text-[13px]"
      : size === "sm"
      ? "h-9 w-9 rounded-xl text-[10px]"
      : "h-12 w-12 rounded-2xl text-[11px]";

  if (brandKey === "nsut") {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} shrink-0 bg-gradient-to-br from-[#F7EFE6] to-[#EAD7CF] border border-[#C9AA7A]/55 flex flex-col items-center justify-center shadow-[0_8px_20px_-10px_rgba(138,78,87,0.35)]`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-[72%] h-[72%]">
          <path
            d="M18 4L29 9V17.5C29 24.3 24.2 29.7 18 32C11.8 29.7 7 24.3 7 17.5V9L18 4Z"
            fill="#FFFDF9"
            stroke="#8A4E57"
            strokeWidth="1.6"
          />
          <circle cx="18" cy="17" r="4.5" stroke="#C9AA7A" strokeWidth="1.5" />
          <path
            d="M18 11V12.5M18 21.5V23M12 17H13.5M22.5 17H24"
            stroke="#8A4E57"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (brandKey === "cdot") {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} shrink-0 bg-gradient-to-br from-[#F5EAEC] to-[#E5CED2] border border-[#A66770]/45 flex flex-col items-center justify-center shadow-[0_8px_20px_-10px_rgba(138,78,87,0.35)]`}
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-[74%] h-[74%]">
          <circle cx="18" cy="18" r="12" fill="#FFFDF9" stroke="#C9AA7A" strokeWidth="1.4" />
          <path
            d="M12.5 22.5C14 20 15.8 18.8 18 18.8C20.2 18.8 22 20 23.5 22.5"
            stroke="#8A4E57"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10.5 16.5C12.6 13.8 15.1 12.5 18 12.5C20.9 12.5 23.4 13.8 25.5 16.5"
            stroke="#A66770"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="23.5" r="2.1" fill="#8A4E57" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} shrink-0 bg-gradient-to-br from-[#F7F1E4] to-[#E7D8C3] border border-[#C9AA7A]/55 flex flex-col items-center justify-center shadow-[0_8px_20px_-10px_rgba(138,78,87,0.35)]`}
    >
      <svg viewBox="0 0 36 36" fill="none" className="w-[74%] h-[74%]">
        <rect
          x="5"
          y="6"
          width="26"
          height="24"
          rx="8"
          fill="#FFFDF9"
          stroke="#C9AA7A"
          strokeWidth="1.4"
        />
        <path
          d="M10 22.5L15 17L19 19.5L25.5 12"
          stroke="#8A4E57"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25.5" cy="12" r="2.2" fill="#A66770" />
      </svg>
    </div>
  );
}

/**
 * Editorial technical composition visual accompanying each internship slide.
 */
export function InternshipVisual({ brandKey }: { brandKey: ExperienceBrandKey }) {
  if (brandKey === "nsut") {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full min-h-[230px] rounded-[1.5rem] bg-gradient-to-br from-[#F8F2EA] via-[#F2E7DD] to-[#E8D6CF] border border-[#C9AA7A]/35 p-5 flex flex-col justify-between relative overflow-hidden"
      >
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8A4E57]">
          <span>Centre of Excellence in AI</span>
          <span>Research Track</span>
        </div>

        <svg viewBox="0 0 340 165" fill="none" className="w-full h-auto my-2">
          <rect
            x="16"
            y="18"
            width="308"
            height="128"
            rx="20"
            fill="#FFFDF9"
            stroke="#C9AA7A"
            strokeOpacity="0.55"
          />
          {/* Input -> Shield -> Robust Output diagram */}
          <rect x="34" y="54" width="64" height="56" rx="14" fill="#F4EDE3" stroke="#C9AA7A" strokeOpacity="0.45" />
          <circle cx="66" cy="76" r="10" stroke="#8C7F7A" strokeWidth="1.6" strokeDasharray="3 3" />
          <rect x="48" y="94" width="36" height="6" rx="3" fill="#D9CABB" />

          <path d="M104 82H132" stroke="#A66770" strokeWidth="1.8" strokeDasharray="4 3" />

          <path
            d="M170 40L206 54V82C206 104 190 120 170 127C150 120 134 104 134 82V54L170 40Z"
            fill="#F7ECEE"
            stroke="#8A4E57"
            strokeWidth="2"
          />
          <circle cx="170" cy="82" r="13" fill="#FFFDF9" stroke="#A66770" strokeWidth="1.6" />
          <path d="M164 82L168.5 86.5L176.5 77.5" stroke="#8A4E57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <path d="M210 82H238" stroke="#A66770" strokeWidth="1.8" />

          <rect x="242" y="54" width="64" height="56" rx="14" fill="#E9F3EC" stroke="#B6D7C0" />
          <rect x="255" y="70" width="38" height="8" rx="4" fill="#2F6841" fillOpacity="0.72" />
          <rect x="255" y="84" width="28" height="7" rx="3.5" fill="#2F6841" fillOpacity="0.35" />
        </svg>

        <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[#5E534F]">
          <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
            AI Security
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
            Adversarial Robustness
          </span>
        </div>
      </div>
    );
  }

  if (brandKey === "cdot") {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full min-h-[230px] rounded-[1.5rem] bg-gradient-to-br from-[#F7ECEE] via-[#F2E4E4] to-[#E6D0D3] border border-[#A66770]/30 p-5 flex flex-col justify-between relative overflow-hidden"
      >
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8A4E57]">
          <span>Modular AI & Systems</span>
          <span>3 Workstreams</span>
        </div>

        <svg viewBox="0 0 340 165" fill="none" className="w-full h-auto my-2">
          <rect
            x="16"
            y="14"
            width="308"
            height="64"
            rx="16"
            fill="#FFFDF9"
            stroke="#C9AA7A"
            strokeOpacity="0.55"
          />
          <circle cx="52" cy="46" r="16" fill="#F7ECEE" stroke="#A66770" strokeOpacity="0.55" />
          <path d="M40 46Q46 34 52 46T64 46" stroke="#8A4E57" strokeWidth="2" strokeLinecap="round" />
          <rect x="82" y="32" width="110" height="10" rx="5" fill="#EADDD6" />
          <rect x="82" y="49" width="150" height="8" rx="4" fill="#F3ECE6" />
          <rect x="246" y="34" width="60" height="22" rx="11" fill="#A66770" fillOpacity="0.16" />

          <rect
            x="16"
            y="88"
            width="148"
            height="62"
            rx="16"
            fill="#FFFDF9"
            stroke="#C9AA7A"
            strokeOpacity="0.55"
          />
          <rect x="30" y="104" width="68" height="9" rx="4.5" fill="#E8DAD2" />
          <rect x="30" y="120" width="112" height="8" rx="4" fill="#F4EDE5" />
          <circle cx="140" cy="118" r="8" fill="#E9F3EC" stroke="#B6D7C0" />

          <rect
            x="176"
            y="88"
            width="148"
            height="62"
            rx="16"
            fill="#FFFDF9"
            stroke="#C9AA7A"
            strokeOpacity="0.55"
          />
          <rect x="190" y="104" width="76" height="9" rx="4.5" fill="#EAD9D8" />
          <rect x="190" y="120" width="106" height="8" rx="4" fill="#F5ECEB" />
          <circle cx="300" cy="118" r="8" fill="#A66770" fillOpacity="0.22" />
        </svg>

        <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[#5E534F]">
          <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
            Voice Assistant · Qwen
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
            Faster-Whisper · Linux
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
            Angular Task App
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full h-full min-h-[230px] rounded-[1.5rem] bg-gradient-to-br from-[#F7F1E5] via-[#EFE3D2] to-[#E6D3BC] border border-[#C9AA7A]/40 p-5 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8A4E57]">
        <span>Product & Data Analytics</span>
        <span>Funnel Diagnostics</span>
      </div>

      <svg viewBox="0 0 340 165" fill="none" className="w-full h-auto my-2">
        <rect
          x="16"
          y="16"
          width="308"
          height="132"
          rx="20"
          fill="#FFFDF9"
          stroke="#C9AA7A"
          strokeOpacity="0.55"
        />
        {/* Funnel Bars: Signups -> GPU Launches -> Purchases -> Revenue */}
        <rect x="38" y="40" width="264" height="16" rx="8" fill="#A66770" fillOpacity="0.82" />
        <rect x="38" y="66" width="212" height="16" rx="8" fill="#A66770" fillOpacity="0.56" />
        <rect x="38" y="92" width="154" height="16" rx="8" fill="#C9AA7A" fillOpacity="0.72" />
        <rect x="38" y="118" width="112" height="14" rx="7" fill="#E6D5BF" />

        <path
          d="M235 122L258 102L276 110L300 84"
          stroke="#8A4E57"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="300" cy="84" r="4.5" fill="#8A4E57" />
      </svg>

      <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[#5E534F]">
        <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
          Conversion Funnels
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9]/85 border border-[#C9AA7A]/30">
          Payment Drop-Offs
        </span>
      </div>
    </div>
  );
}
