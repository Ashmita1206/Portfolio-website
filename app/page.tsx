import React from "react";
import HeroSection from "@/components/home/HeroSection";
import SystemTelemetryBanner from "@/components/home/SystemTelemetryBanner";
import FlagshipProjectsShowcase from "@/components/home/FlagshipProjectsShowcase";
import SystemsMap from "@/components/home/SystemsMap";
import ExperienceTimeline from "@/components/home/ExperienceTimeline";
import HonorsSection from "@/components/home/HonorsSection";
import PublicationsSection from "@/components/home/PublicationsSection";
import FloatingRAGWidget from "@/components/home/FloatingRAGWidget";
import { getFeaturedProjects } from "@/lib/projects";

export const metadata = {
  title: "Ashmita Goyal | AI/ML Engineer & Systems Builder",
  description:
    "Data Science at DSEU (CGPA 9.31), AI/ML at C-DOT and NSUT CoE in AI. Building speech intelligence with Faster-Whisper, Qwen, and full-stack systems.",
};

export default async function Home() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <div className="flex flex-col w-full">
      {/* 01. Hero Section with Editorial Glassmorphic Photo & Tech Stack */}
      <HeroSection />

      {/* 02. Live System Telemetry Banner */}
      <SystemTelemetryBanner />

      {/* 03. Flagship Case Studies Showcase */}
      <FlagshipProjectsShowcase projects={featuredProjects} />

      {/* 04. Interactive Systems Topology & Skills Map */}
      <SystemsMap />

      {/* 05. Experience & Career Trajectory Timeline */}
      <ExperienceTimeline />

      {/* 06. Academic Excellence, Podiums & Leadership */}
      <HonorsSection />

      {/* 07. Research Papers & Technical Publications */}
      <PublicationsSection />

      {/* 08. Floating RAG & Faster-Whisper Speech Assistant Widget */}
      <FloatingRAGWidget />
    </div>
  );
}

