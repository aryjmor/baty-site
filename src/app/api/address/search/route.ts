import { NextResponse, type NextRequest } from "next/server";
import { searchAddress } from "@/lib/data/providers";
import { liveDataEnabled } from "@/lib/data/analyze";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 120);
  if (q.length < 3) return NextResponse.json({ results: [] });
  if (!liveDataEnabled()) return NextResponse.json({ results: [], mode: "demo" });
  if (!rateLimit("search:" + clientIp(req.headers), 120, 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  try {
    return NextResponse.json({ results: await searchAddress(q), mode: "live" }, { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch {
    return NextResponse.json({ results: [], error: "provider_unavailable" }, { status: 502 });
  }
}
