import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

// Server-only — never prefixed with NEXT_PUBLIC_, so it never reaches the browser bundle.
const PROXY_URL = process.env.WINSTON_API_URL || "http://3.144.134.48:8000";
const PROXY_KEY = process.env.WINSTON_API_KEY || "";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const res = await fetch(`${PROXY_URL}/v1/admin/budgets`, {
    headers: { "X-Winston-API-Key": PROXY_KEY, "X-Clerk-User-Id": userId },
    cache: "no-store",
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const res = await fetch(`${PROXY_URL}/v1/admin/budgets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Winston-API-Key": PROXY_KEY,
      "X-Clerk-User-Id": userId,
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
