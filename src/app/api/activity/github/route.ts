import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import { fetchGitHubActivity } from "@/lib/github";

export async function GET() {
  const data = await fetchGitHubActivity(PROFILE.githubUsername);

  if (!data) {
    return NextResponse.json(
      { error: "Unable to load GitHub contribution data." },
      { status: 503 }
    );
  }

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}

