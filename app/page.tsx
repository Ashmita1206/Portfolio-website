import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import ContactSection from "@/components/sections/ContactSection";
import { getGitHubRepositories } from "@/lib/github";

export default async function Home() {
  const { repos, source } = await getGitHubRepositories();

  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection initialRepos={repos} source={source} />
      <AchievementsSection />
      <LeadershipSection />
      <ContactSection />
    </div>
  );
}
