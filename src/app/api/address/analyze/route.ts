import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { analyzeAddress, liveDataEnabled } from "@/lib/data/analyze";
import { demoAnalysis } from "@/lib/data/demo";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const body = z.object({
  label: z.string().max(200),
  e: z.number().min(2_480_000).max(2_840_000),
  n: z.number().min(1_070_000).max(1_300_000),
  lat: z.number(),
  lon: z.number(),
  featureId: z.string().max(40).optional(),
  demo: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_address" }, { status: 400 });
  if (parsed.data.demo || !liveDataEnabled()) return NextResponse.json(demoAnalysis());
  if (!rateLimit("analyze:" + clientIp(req.headers), 30, 60 * 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const result = await analyzeAddress(parsed.data);
  if (result.providers.every((p) => p.status === "error"))
    return NextResponse.json({ error: "providers_unavailable" }, { status: 502 });
  return NextResponse.json(result);
}
