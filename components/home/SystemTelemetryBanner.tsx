"use client";

import React from "react";
import { Cpu, GitCommit, Database, Clock, Radio, Activity } from "lucide-react";

export default function SystemTelemetryBanner() {
  const telemetryData = [
    {
      icon: <Activity className="h-3.5 w-3.5 text-[#78B887]" />,
      label: "SYSTEM STATUS",
      value: "ALL NODES OPERATIONAL",
      highlight: true,
    },
    {
      icon: <Cpu className="h-3.5 w-3.5 text-[#FCF1D0]" />,
      label: "CLUSTER LOAD",
      value: "28.4% (8x H100 SXM5)",
    },
    {
      icon: <Database className="h-3.5 w-3.5 text-[#D4B595]" />,
      label: "ACTIVE VECTOR EMBEDDINGS",
      value: "1.42M DENSE TOKENS",
    },
    {
      icon: <GitCommit className="h-3.5 w-3.5 text-[#C5A880]" />,
      label: "LATEST COMMIT",
      value: "feat(eval): distributed speculative decoding [7a9f4c2]",
    },
    {
      icon: <Clock className="h-3.5 w-3.5 text-[#C5BDB5]" />,
      label: "SYSTEM UPTIME",
      value: "99.98% (4,120 HRS)",
    },
    {
      icon: <Radio className="h-3.5 w-3.5 text-[#78B887]" />,
      label: "NETWORK LATENCY",
      value: "14ms (p99)",
    },
  ];

  return (
    <div className="w-full border-y border-[hsla(30,15%,85%,0.08)] bg-[#0B0806]/90 backdrop-blur-md overflow-hidden py-2.5">
      <div className="flex animate-ticker whitespace-nowrap">
        {/* First Loop */}
        <div className="flex items-center space-x-8 px-4">
          {telemetryData.map((item, idx) => (
            <div key={`loop1-${idx}`} className="flex items-center space-x-2 text-xs font-mono">
              {item.icon}
              <span className="text-[#8C827A] tracking-wider">{item.label}:</span>
              <span
                className={
                  item.highlight
                    ? "text-[#78B887] font-semibold"
                    : "text-[#FDFBF7]"
                }
              >
                {item.value}
              </span>
              <span className="text-[#8C827A]/40 ml-4">//</span>
            </div>
          ))}
        </div>

        {/* Second Loop for Seamless Infinite Marquee */}
        <div className="flex items-center space-x-8 px-4" aria-hidden="true">
          {telemetryData.map((item, idx) => (
            <div key={`loop2-${idx}`} className="flex items-center space-x-2 text-xs font-mono">
              {item.icon}
              <span className="text-[#8C827A] tracking-wider">{item.label}:</span>
              <span
                className={
                  item.highlight
                    ? "text-[#78B887] font-semibold"
                    : "text-[#FDFBF7]"
                }
              >
                {item.value}
              </span>
              <span className="text-[#8C827A]/40 ml-4">//</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
