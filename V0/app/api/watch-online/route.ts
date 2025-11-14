import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();
    if (!url) return NextResponse.json({ error: "URL required" }, { status: 400 });

    const flask = process.env.FLASK_BACKEND_URL || "http://localhost:5000";

    const res = await fetch(`${flask}/watch-online?url=${encodeURIComponent(url)}`);
    const data = await res.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Streaming link fetch failed" }, { status: 500 });
  }
}
