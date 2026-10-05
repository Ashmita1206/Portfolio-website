"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  TrendingUp,
  MapPin,
  ChevronRight,
  Layers,
  Sparkles,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  technologies: string[];
}

export default function ExperienceTimeline() {
  const experiences: ExperienceItem[] = [
    {
      period: "JUN 2026 — AUG 2026",
      role: "AI/ML Intern",
      company: "Centre for Development of Telematics (C-DOT)",
      location: "New Delhi, India",
      type: "Internship",
      summary:
        "Engineered modular speech-processing and LLM inference pipelines using Qwen and Whisper/Faster-Whisper; automated Linux backend log rotation and developed an Angular task-management app.",
      achievements: [
        "Engineered modular speech-processing and LLM inference pipelines combining Qwen and Whisper/Faster-Whisper for automated transcription and intelligent analysis.",
        "Automated Linux backend system maintenance and log rotation scripts to ensure high server uptime and operational efficiency.",
        "Designed and developed a responsive task-management application in Angular with integrated backend services.",
      ],
      metrics: [
        { label: "Speech Pipeline Latency", value: "< 200ms" },
        { label: "Linux Script Uptime", value: "100%" },
        { label: "App Response Latency", value: "< 50ms" },
      ],
      technologies: [
        "Python",
        "Qwen",
        "Whisper",
        "Faster-Whisper",
        "Linux",
        "Angular",
        "Shell Scripting",
        "REST APIs",
      ],
    },
    {
      period: "JUN 2025 — AUG 2025",
      role: "AI/ML Research Intern",
      company: "Netaji Subhas University of Technology (NSUT)",
      location: "New Delhi, India",
      type: "Research Internship",
      summary:
        "Conducted research under the Centre of Excellence in AI focusing on AI security, adversarial robustness, and secure ML systems.",
      achievements: [
        "Conducted research under the Centre of Excellence in AI focusing on AI security, adversarial robustness, and secure ML systems.",
        "Evaluated deep learning model resilience against adversarial evasion and data poisoning vectors.",
        "Developed automated benchmarking pipelines and empirical stress tests to evaluate secure machine learning defenses.",
      ],
      metrics: [
        { label: "Research Lab", value: "CoE in AI" },
        { label: "Domain Focus", value: "Adversarial ML" },
        { label: "Defensive Robustness", value: "Evaluated" },
      ],
      technologies: [
        "Python",
        "PyTorch",
        "TensorFlow",
        "Scikit-learn",
        "Adversarial ML",
        "Security Defense",
        "Benchmark Suites",
      ],
    },
  ];

  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(340,20%,80%,0.1)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#C98CA2] shadow-[0_0_8px_rgba(201,140,162,0.6)]"></span>
            <span className="font-mono text-xs text-[#C98CA2] tracking-wider uppercase">
              // 05. CAREER TRAJECTORY & IMPACT
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Professional Engineering Trajectory
          </h2>
          <p className="mt-3 text-[#D0C5C0] text-base max-w-2xl leading-relaxed">
            A track record of engineering leadership, verified production metrics, and distributed systems architecture in high-velocity AI environments.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#9E8E92] bg-[#1E1716]/90 border border-[hsla(340,20%,80%,0.1)] px-3 py-1.5 rounded-lg shadow-sm">
          <Briefcase className="h-3.5 w-3.5 text-[#C98CA2]" />
          <span>PRODUCTION IMPACT VERIFIED</span>
        </div>
      </div>

      {/* Timeline Flow */}
      <div className="relative">
        {/* Glowing Vertical Guide Rail */}
        <div className="hidden lg:block absolute left-8 top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#C98CA2]/50 via-[#C98CA2]/20 to-transparent" />

        <div className="space-y-8 lg:space-y-10">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="relative lg:pl-20 transition-all duration-300"
              >
                {/* Node Milestone Indicator on Timeline Rail */}
                <div className="hidden lg:flex absolute left-6 top-8 -translate-x-1/2 items-center justify-center">
                  <div
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                      isExpanded
                        ? "bg-[#C98CA2] border-[#C98CA2] shadow-[0_0_16px_rgba(201,140,162,0.6)]"
                        : "bg-[#1E1716] border-[#9E8E92] hover:border-[#C98CA2]"
                    }`}
                  />
                </div>

                <Card
                  onClick={() => setExpandedIndex(idx)}
                  className={`p-6 sm:p-8 transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? "border-[#C98CA2]/40 bg-[#1E1716]/95 shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
                      : "border-[hsla(340,20%,80%,0.1)] bg-[#1E1716]/70 hover:border-[#C98CA2]/25 hover:bg-[#2A2120]/80"
                  }`}
                >
                  {/* Top Bar: Dates, Type, Location */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#C98CA2] bg-[#2A2120] px-2.5 py-1 rounded-md border border-[hsla(340,20%,80%,0.15)]">
                        {exp.period}
                      </span>
                      <Badge variant="rose" className="text-[10px]">
                        {exp.type}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#9E8E92]">
                      <MapPin className="h-3.5 w-3.5 text-[#C98CA2]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#FDFBF7] tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[#C98CA2] mt-1 font-mono">
                      @ {exp.company}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-[#D0C5C0] leading-relaxed mb-6">
                    {exp.summary}
                  </p>

                  {/* Quantified Metrics 3-Pack */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 p-4 rounded-xl bg-[#120E0D]/85 border border-[hsla(340,20%,80%,0.1)]">
                    {exp.metrics.map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="text-[10px] font-mono text-[#9E8E92] uppercase tracking-wider block">
                          {m.label}
                        </span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-lg sm:text-xl font-mono font-bold text-[#C98CA2]">
                            {m.value}
                          </span>
                          <TrendingUp className="h-3 w-3 text-[#85C497]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quantified Engineering Key Achievements */}
                  <div className="space-y-2.5 mb-6">
                    <p className="text-xs font-mono text-[#9E8E92] uppercase tracking-wider">
                      Key Engineering Accomplishments:
                    </p>
                    {exp.achievements.map((item, aIdx) => (
                      <div
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D0C5C0] leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#85C497] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-4 border-t border-[hsla(340,20%,80%,0.1)] flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-mono text-[#9E8E92] mr-2">
                      TECH STACK:
                    </span>
                    {exp.technologies.map((tech, tIdx) => (
                      <Badge
                        key={tIdx}
                        variant="outline"
                        className="text-[10px] py-0.5 px-2 text-[#D0C5C0] border-[hsla(340,20%,80%,0.12)] hover:border-[#C98CA2]/40 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
