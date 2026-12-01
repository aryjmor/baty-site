import { NextResponse, type NextRequest } from "next/server";
import { leadInput } from "@/lib/leads/schema";
import { createLead, draftLead, StorageNotConfigured } from "@/lib/leads/store";
import { z } from "zod";
import { emailConfigured, notifyTeam, sendReportToClient, summarize } from "@/lib/leads/notify";
import type { Lead } from "@/lib/leads/schema";
import { analyzeAddress, liveDataEnabled } from "@/lib/data/analyze";
import { demoAnalysis } from "@/lib/data/demo";
import { buildPreliminaryPdf, preliminaryFileName } from "@/lib/report/preliminary";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** Address-analysis leads carry the analysed point: the PDF is rebuilt server-side, never trusted from the client. */
const reportReq = z.object({ label: z.string().min(3).max(200), e: z.number().min(2_480_000).max(2_840_000), n: z.number().min(1_070_000).max(1_300_000), lat: z.number(), lon: z.number(), featureId: z.string().max(40).optional(), demo: z.boolean().optional() });

async function buildReport(payload: Record<string, unknown>) {
  const r = reportReq.safeParse(payload.report);
  if (!r.success) return null;
  try {
    const analysis = r.data.demo || !liveDataEnabled() ? demoAnalysis() : await analyzeAddress(r.data);
    return { address: analysis.address.label, file: { filename: preliminaryFileName(analysis), content: await buildPreliminaryPdf(analysis), contentType: "application/pdf" } };
  } catch (e) {
    console.error("[lead] report generation failed", e);
    return null;
  }
}

/** Notifies the team, then (for address analyses) e-mails the PDF to the client. */
async function deliver(lead: Lead) {
  const report = lead.source === "address_analysis" ? await buildReport(lead.payload as Record<string, unknown>) : null;
  const notified = await notifyTeam(lead, report ? [report.file] : undefined);
  const reportSent = notified && report ? await sendReportToClient(lead, report.file, report.address) : false;
  return { notified, reportSent };
}

export async function POST(req: NextRequest) {
  const limit = Number(process.env.LEAD_RATE_LIMIT_PER_HOUR ?? 8);
  if (!rateLimit("lead:" + clientIp(req.headers), limit, 60 * 60_000))
    return NextResponse.json({ ok: false, error: "Trop de demandes envoyées. Merci de réessayer plus tard." }, { status: 429 });

  const parsed = leadInput.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
    return NextResponse.json({ ok: false, error: "Certains champs sont à corriger.", fieldErrors }, { status: 422 });
  }
  const { consent: _consent, company, ...data } = parsed.data;
  if (company) return NextResponse.json({ ok: true }); // honeypot: silently accept bots, store nothing
  const summary = summarize(data);
  const failure = (status: number) => NextResponse.json(
    { ok: false, error: "Votre demande n'a pas pu être enregistrée. Rien n'a été transmis. Vous pouvez réessayer dans un instant." },
    { status },
  );
  try {
    const lead = await createLead(data, summary);
    const { notified, reportSent } = await deliver(lead);
    return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), notified, reportSent });
  } catch (e) {
    if (!(e instanceof StorageNotConfigured)) {
      console.error("[lead] storage failure", e);
      // Database down but e-mail available: the team still receives the request.
      if (emailConfigured()) {
        const lead = draftLead(data, summary);
        const d = await deliver(lead);
        if (d.notified) return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), ...d });
      }
      return failure(500);
    }
    // E-mail-only mode (no database): success only if the e-mail actually left.
    const lead = draftLead(data, summary);
    const d = await deliver(lead);
    if (d.notified) return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), ...d });
    console.error("[lead] no storage and e-mail failed or not configured");
    return failure(503);
  }
}
