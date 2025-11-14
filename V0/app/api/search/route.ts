import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();
    if (!query) return NextResponse.json({ error: "Search query required" }, { status: 400 });

    const flask = process.env.FLASK_BACKEND_URL || "http://localhost:5000";

    const res = await fetch(`${flask}/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
