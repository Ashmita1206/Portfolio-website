import { NextResponse } from "next/server";
import { getGitHubRepositories } from "@/lib/github";

export async function GET() {
  const result = await getGitHubRepositories();
  return NextResponse.json({
    repos: result.repos,
    totalCount: result.repos.length,
    source: result.source,
  });
}
