import {
  GitHubRepoItem,
  ProjectCategory,
  ProjectStatus,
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
  archived: boolean;
  stargazers_count: number;
  pushed_at: string;
  updated_at: string;
  homepage: string | null;
}

const GITHUB_USER = "Ashmita1206";

function inferCategory(raw: RawGitHubRepo): ProjectCategory {
  const override = REPO_OVERRIDES[raw.name];
  if (override) return override.category;

  const text = `${raw.name} ${raw.description ?? ""} ${(raw.topics ?? []).join(" ")}`.toLowerCase();
  if (/(ai|ml|llm|voice|speech|whisper|rag|agent|nlp)/.test(text)) return "AI/ML";
  if (/(data|analytics|ml|notebook|clean|air|stock)/.test(text) || raw.language === "Jupyter Notebook") {
    return "Data Science";
  }
  if (/(sql|api|backend|server|database|flask|fastapi)/.test(text) || raw.language === "TSQL") {
    return "Backend";
  }
  if (/(cli|tool|extension|script|clip)/.test(text)) return "Tools";
  if (["TypeScript", "JavaScript", "HTML", "CSS", "PHP"].includes(raw.language ?? "")) {
    return "Web Development";
  }
  return "Other";
}

function inferStatus(raw: RawGitHubRepo): ProjectStatus {
  if (raw.archived) return "Archived";
  const override = REPO_OVERRIDES[raw.name];
  if (override) return override.status;
  return raw.description ? "Completed" : "In Progress";
}

function sanitizeDemoUrl(raw: RawGitHubRepo): string | undefined {
  const overrideDemo = REPO_OVERRIDES[raw.name]?.demoUrl;
  if (overrideDemo) return overrideDemo;

  // Forked repositories often retain upstream project homepages that do not represent Ashmita's deployment.
  if (raw.fork) return undefined;

  const hp = (raw.homepage ?? "").trim();
  if (!hp || !hp.startsWith("https://")) return undefined;
  if (hp.includes("localhost") || hp.includes("127.0.0.1")) return undefined;
  // Ignore unverified stale deployments we already checked to avoid broken links
  if (
    hp.includes("money-mentor-eight.vercel.app") ||
    hp.includes("fund-guard-project.vercel.app")
  ) {
    return undefined;
  }
  return hp;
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
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4500),
      }
    );

    if (!res.ok) {
      return { repos: VERIFIED_GITHUB_FALLBACK, source: "verified-snapshot" };
    }

    const rawRepos = (await res.json()) as RawGitHubRepo[];
    if (!Array.isArray(rawRepos) || rawRepos.length === 0) {
      return { repos: VERIFIED_GITHUB_FALLBACK, source: "verified-snapshot" };
    }

    const normalized: GitHubRepoItem[] = rawRepos
      .filter((r) => Boolean(r.name && r.html_url))
      .map((raw) => {
        const override = REPO_OVERRIDES[raw.name];
        const description =
          (raw.description ?? "").trim() ||
          override?.summary ||
          "Source repository on GitHub.";

        return {
          name: raw.name,
          url: raw.html_url,
          description,
          language: raw.language || "Repository",
          topics: raw.topics ?? [],
          category: inferCategory(raw),
          status: inferStatus(raw),
          fork: raw.fork,
          archived: raw.archived,
          stars: raw.stargazers_count ?? 0,
          updatedAt: raw.pushed_at || raw.updated_at,
          demoUrl: sanitizeDemoUrl(raw),
        };
      });

    return { repos: normalized, source: "live-github" };
  } catch {
    return { repos: VERIFIED_GITHUB_FALLBACK, source: "verified-snapshot" };
  }
}
