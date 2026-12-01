import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { analyzeAddress, liveDataEnabled } from "@/lib/data/analyze";
import { demoAnalysis } from "@/lib/data/demo";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { buildPreliminaryPdf, preliminaryFileName } from "@/lib/report/preliminary";

export const runtime = "nodejs";

const body = z.object({
  label: z.string().min(3).max(200),
  e: z.number().min(2_480_000).max(2_840_000),
  n: z.number().min(1_070_000).max(1_300_000),
  lat: z.number(),
  lon: z.number(),
  featureId: z.string().max(40).optional(),
  demo: z.boolean().optional(),
});

/** Automatic preliminary PDF. The analysis is recomputed server-side: the client never supplies scores. */
export async function POST(req: NextRequest) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_address" }, { status: 400 });
  if (!rateLimit("report:" + clientIp(req.headers), 20, 60 * 60_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const analysis = parsed.data.demo || !liveDataEnabled() ? demoAnalysis() : await analyzeAddress(parsed.data);
  if (analysis.mode === "live" && analysis.providers.every((p) => p.status === "error")) return NextResponse.json({ error: "providers_unavailable" }, { status: 502 });
  const pdf = await buildPreliminaryPdf(analysis);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${preliminaryFileName(analysis)}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
