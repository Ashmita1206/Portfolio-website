import React from "react";
import HeroSection from "@/components/home/HeroSection";
import SystemTelemetryBanner from "@/components/home/SystemTelemetryBanner";
import FlagshipProjectsShowcase from "@/components/home/FlagshipProjectsShowcase";
import SystemsMap from "@/components/home/SystemsMap";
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
      {/* 01. Hero Section */}
      <HeroSection />

      {/* 02. Live System Telemetry Banner */}
      <SystemTelemetryBanner />

      {/* 03. Flagship Case Studies Showcase */}
      <FlagshipProjectsShowcase projects={featuredProjects} />

      {/* 04. Interactive Systems Topology & Skills Map */}
      <SystemsMap />
    </div>
  );
}
