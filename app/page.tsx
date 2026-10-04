import React from "react";
import HeroSection from "@/components/home/HeroSection";
import SystemTelemetryBanner from "@/components/home/SystemTelemetryBanner";
import FlagshipProjectsShowcase from "@/components/home/FlagshipProjectsShowcase";
import SystemsMap from "@/components/home/SystemsMap";
import ExperienceTimeline from "@/components/home/ExperienceTimeline";
import PublicationsSection from "@/components/home/PublicationsSection";
import AIAssistantEmbed from "@/components/home/AIAssistantEmbed";
import { getFeaturedProjects } from "@/lib/projects";

export const metadata = {
  title: "Ashmita Goyal | AI/ML Engineer & Systems Architect",
  description:
    "Engineering autonomous agent swarms, multimodal RAG pipelines, and high-performance intelligent interfaces with deterministic latency and verifiable safety bounds.",
};

export default async function Home() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <div className="flex flex-col w-full">
      {/* 01. Hero Section with #FCF1D0 Primary CTA */}
      <HeroSection />

      {/* 02. Live System Telemetry Banner */}
      <SystemTelemetryBanner />

      {/* 03. Flagship Case Studies Showcase */}
      <FlagshipProjectsShowcase projects={featuredProjects} />

      {/* 04. Interactive Systems Topology & Skills Map */}
      <SystemsMap />

      {/* 05. Experience & Career Trajectory Timeline */}
      <ExperienceTimeline />

      {/* 06. Research Papers & Technical Publications */}
      <PublicationsSection />

      {/* 07. Embedded AI Assistant Terminal */}
      <AIAssistantEmbed />
    </div>
  );
}
