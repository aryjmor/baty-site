import { NextResponse, type NextRequest } from "next/server";
import { leadInput } from "@/lib/leads/schema";
import { createLead, draftLead, StorageNotConfigured } from "@/lib/leads/store";
import { emailConfigured, notifyTeam, summarize } from "@/lib/leads/notify";
import { clientIp, rateLimit } from "@/lib/rate-limit";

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
    const notified = await notifyTeam(lead);
    return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), notified });
  } catch (e) {
    if (!(e instanceof StorageNotConfigured)) {
      console.error("[lead] storage failure", e);
      // Database down but e-mail available: the team still receives the request.
      if (emailConfigured()) {
        const lead = draftLead(data, summary);
        if (await notifyTeam(lead)) return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), notified: true });
      }
      return failure(500);
    }
    // E-mail-only mode (no database): success only if the e-mail actually left.
    const lead = draftLead(data, summary);
    if (await notifyTeam(lead)) return NextResponse.json({ ok: true, reference: lead.id.slice(0, 8).toUpperCase(), notified: true });
    console.error("[lead] no storage and e-mail failed or not configured");
    return failure(503);
  }
}
