import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";
import { fetchLeetCodeActivity } from "@/lib/leetcode";

export async function GET() {
  const data = await fetchLeetCodeActivity(PROFILE.leetcodeUsername);

  if (!data) {
    return NextResponse.json(
      { error: "Unable to load LeetCode activity data." },
      { status: 503 }
    );
  }

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}

