import fs from "fs";
import path from "path";

export interface ProjectMetric {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: "Agentic AI" | "Multimodal RAG" | "Distributed Systems" | "Web Systems" | string;
  featured: boolean;
  tagline: string;
  metrics: ProjectMetric[];
  technologies: string[];
  problem: string;
  architecture: string;
  challenges: string[];
  results: string;
  githubUrl: string;
  demoUrl?: string;
  videoUrl?: string;
}

const projectsDirectory = path.join(process.cwd(), "content", "projects");

export async function getAllProjects(): Promise<Project[]> {
  try {
    if (!fs.existsSync(projectsDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(projectsDirectory);
    const projects: Project[] = [];

    for (const fileName of fileNames) {
      if (fileName.endsWith(".json")) {
        const fullPath = path.join(projectsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const projectData = JSON.parse(fileContents) as Project;
        projects.push(projectData);
      }
    }

    return projects;
  } catch (error) {
    console.error("Error loading projects:", error);
    return [];
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getAllProjects();
  return projects.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getAllProjects();
  return projects.find((p) => p.slug === slug) || null;
}
