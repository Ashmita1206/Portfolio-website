import {
  GitHubRepoItem,
  ProjectCategory,
  ProjectStatus,
  ProjectVisualTheme,
  REPO_OVERRIDES,
  VERIFIED_GITHUB_FALLBACK,
} from "@/content/github-catalog";

interface RawGitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  private?: boolean;
  archived: boolean;
  stargazers_count: number;
  pushed_at: string;
  updated_at: string;
  homepage: string | null;
}

const GITHUB_USER = "Ashmita1206";

function inferCategories(raw: RawGitHubRepo): ProjectCategory[] {
  const override = REPO_OVERRIDES[raw.name];
  if (override?.categories?.length) return override.categories;

  const text = `${raw.name} ${raw.description ?? ""} ${(raw.topics ?? []).join(" ")}`.toLowerCase();
  const categories = new Set<ProjectCategory>();

  if (/(llm|gpt|qwen|whisper|rag|langchain|langgraph|mcp|agent|genai|generative)/.test(text)) {
    categories.add("Generative AI / LLMs");
    categories.add("AI / ML");
  }
  if (/(^|\b)(ai|ml|speech|voice|deepfake|anomaly|classification|ml\b)/.test(text)) {
    categories.add("AI / ML");
  }
  if (
    /(data|analytics|notebook|clean|air|stock|streamlit|pandas|tabular)/.test(text) ||
    raw.language === "Jupyter Notebook"
  ) {
    categories.add("Data Science");
  }
  if (/(sql|api|backend|server|database|flask|fastapi|express|postgres|mongo)/.test(text) || raw.language === "TSQL") {
    categories.add("Backend");
  }
  if (/(cli|tool|extension|script|clip|vault|rotation)/.test(text)) {
    categories.add("Developer Tools");
  }
  if (
    /(react|next|web|dashboard|ui|frontend|portal|html|tailwind)/.test(text) ||
    ["TypeScript", "JavaScript", "HTML", "CSS", "PHP"].includes(raw.language ?? "")
  ) {
    categories.add("Web Development");
  }

  if (categories.size === 0) {
    categories.add("Other");
  }
  return Array.from(categories);
}

function inferStatus(raw: RawGitHubRepo): ProjectStatus {
  if (raw.archived) return "Archived";
  const override = REPO_OVERRIDES[raw.name];
  if (override) return override.status;
  return raw.description ? "Completed" : "In Progress";
}

function inferVisualTheme(
  raw: RawGitHubRepo,
  categories: ProjectCategory[]
): ProjectVisualTheme {
  const override = REPO_OVERRIDES[raw.name]?.visualTheme;
  if (override) return override;

  if (categories.includes("Generative AI / LLMs") || categories.includes("AI / ML")) return "ai-ml";
  if (categories.includes("Data Science")) return "data";
  if (categories.includes("Developer Tools")) return "tools";
  if (categories.includes("Web Development")) return "web";
  return "default";
}

function inferTechnologies(raw: RawGitHubRepo): string[] {
  const curated = REPO_OVERRIDES[raw.name]?.technologies;
  if (curated?.length) return curated;

  const tech = new Set<string>();
  if (raw.language && raw.language !== "Repository") {
    tech.add(raw.language === "TSQL" ? "SQL" : raw.language);
  }
  for (const topic of raw.topics ?? []) {
    if (topic && tech.size < 5) tech.add(topic);
  }
  return Array.from(tech);
}

function sanitizeDemoUrl(raw: RawGitHubRepo): string | undefined {
  const overrideDemo = REPO_OVERRIDES[raw.name]?.demoUrl;
  if (overrideDemo) return overrideDemo;

  // Never trust upstream fork homepages as Ashmita's own verified deployment.
  if (raw.fork) return undefined;

  const hp = (raw.homepage ?? "").trim();
  if (!hp || !hp.startsWith("https://")) return undefined;
  if (hp.includes("localhost") || hp.includes("127.0.0.1")) return undefined;

  // Known broken/stale deployments verified offline
  if (
    hp.includes("money-mentor-eight.vercel.app") ||
    hp.includes("fund-guard-project.vercel.app")
  ) {
    return undefined;
  }
  return hp;
}

function sortUnifiedRepos(repos: GitHubRepoItem[]): GitHubRepoItem[] {
  return [...repos].sort((a, b) => {
    const rankA = a.featuredRank ?? Number.MAX_SAFE_INTEGER;
    const rankB = b.featuredRank ?? Number.MAX_SAFE_INTEGER;
    if (rankA !== rankB) return rankA - rankB;

    // Original repositories precede forks, then sort newest first.
    if (a.fork !== b.fork) return a.fork ? 1 : -1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
}

export interface GitHubFetchResult {
  repos: GitHubRepoItem[];
  source: "live-github" | "verified-snapshot";
}

export async function getGitHubRepositories(): Promise<GitHubFetchResult> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Ashmita-Goyal-Portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?type=public&per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }
    );

    if (!res.ok) {
      return {
        repos: sortUnifiedRepos(VERIFIED_GITHUB_FALLBACK),
        source: "verified-snapshot",
      };
    }

    const rawRepos = (await res.json()) as RawGitHubRepo[];
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return {
        repos: sortUnifiedRepos(VERIFIED_GITHUB_FALLBACK),
        source: "verified-snapshot",
      };
    }

    const seen = new Set<string>();
    const normalized: GitHubRepoItem[] = [];

    for (const raw of rawRepos) {
      if (!raw.name || !raw.html_url || raw.private) continue;
      const dedupeKey = raw.name.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const override = REPO_OVERRIDES[raw.name];
      const categories = inferCategories(raw);
      const description =
        (raw.description ?? "").trim() ||
        override?.summary ||
        "Source repository on GitHub.";

      normalized.push({
        name: raw.name,
        displayTitle: override?.displayTitle,
        url: raw.html_url,
        description,
        language: raw.language || "Repository",
        technologies: inferTechnologies(raw),
        topics: raw.topics ?? [],
        categories,
        status: inferStatus(raw),
        fork: raw.fork,
        archived: raw.archived,
        stars: raw.stargazers_count ?? 0,
        updatedAt: raw.pushed_at || raw.updated_at,
        demoUrl: sanitizeDemoUrl(raw),
        coverImage: override?.coverImage,
        coverAlt: override?.coverAlt,
        visualTheme: inferVisualTheme(raw, categories),
        featuredRank: override?.featuredRank,
        overview: override?.overview,
        problemStatement: override?.problemStatement,
        features: override?.features,
        architecture: override?.architecture,
      });
    }

    return { repos: sortUnifiedRepos(normalized), source: "live-github" };
  } catch {
    return {
      repos: sortUnifiedRepos(VERIFIED_GITHUB_FALLBACK),
      source: "verified-snapshot",
    };
  }
}
