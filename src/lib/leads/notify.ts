import "server-only";
import type { Lead } from "./schema";

const SOURCE_LABEL: Record<Lead["source"], string> = {
  lifestyle_match: "Lifestyle Match",
  address_analysis: "Analyse d'adresse",
  property_inquiry: "Demande sur un bien",
  contact: "Contact",
  consultation: "Demande de consultation",
};

/** Human-readable summary stored with the lead for the advisory team. */
export function summarize(input: Pick<Lead, "source" | "firstName" | "payload" | "message" | "subject" | "contactPref">): string {
  const p = input.payload as Record<string, unknown>;
  const lines = [`Source : ${SOURCE_LABEL[input.source]}`];
  if (input.subject) lines.push(`Sujet : ${input.subject}`);
  if (input.contactPref) lines.push(`Préfère être contacté par : ${input.contactPref === "phone" ? "téléphone" : "e-mail"}`);
  if (typeof p.project === "string") lines.push(`Projet : ${p.project}`);
  if (Array.isArray(p.places) && p.places.length) lines.push(`Secteurs : ${(p.places as string[]).join(", ")}`);
  if (p.openToSuggestions) lines.push("Ouvert aux recommandations de secteurs");
  if (typeof p.budget === "string") lines.push(`Budget : ${p.budget}`);
  if (typeof p.financing === "string") lines.push(`Financement : ${p.financing}`);
  if (typeof p.timing === "string") lines.push(`Calendrier : ${p.timing}`);
  if (Array.isArray(p.essentials) && p.essentials.length) lines.push(`Essentiel : ${(p.essentials as string[]).join(", ")}`);
  if (typeof p.profileSummary === "string") lines.push(`Profil : ${p.profileSummary}`);
  if (typeof p.address === "string") lines.push(`Adresse analysée : ${p.address}`);
  if (typeof p.property === "string") lines.push(`Bien : ${p.property}`);
  if (input.message) lines.push(`Message : ${input.message}`);
  return lines.join("\n");
}

function mail(lead: Lead) {
  const name = [lead.firstName, lead.lastName].filter(Boolean).join(" ");
  const subject = `Nouvelle demande BATY — ${lead.subject || SOURCE_LABEL[lead.source]} — ${name}`;
  const text = `${lead.summary}\n\nContact : ${name} <${lead.email}>${lead.phone ? ` · ${lead.phone}` : ""}\nReçue le : ${new Date(lead.createdAt).toLocaleString("fr-CH", { timeZone: "Europe/Zurich" })}\nRéf. : ${lead.id.slice(0, 8).toUpperCase()}`;
  return { subject, text };
}

/** True when at least one e-mail channel (SMTP or Resend) is configured. */
export function emailConfigured() {
  const to = process.env.LEAD_NOTIFICATION_TO;
  return !!to && (!!process.env.SMTP_HOST || !!process.env.RESEND_API_KEY);
}

type Attachment = { filename: string; content: Buffer; contentType: string };
type Mail = { to: string; subject: string; text: string; replyTo?: string; attachments?: Attachment[] };

/**
 * Sends one e-mail. SMTP first (e.g. an Infomaniak mailbox: mail.infomaniak.com, port 465),
 * Resend as an alternative. Returns false when no channel is configured or sending failed. Never throws.
 */
export async function sendMail(m: Mail): Promise<boolean> {
  if (process.env.SMTP_HOST) {
    try {
      const { createTransport } = await import("nodemailer");
      const port = Number(process.env.SMTP_PORT ?? 465);
      const t = createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
      await t.sendMail({ from: process.env.LEAD_NOTIFICATION_FROM ?? process.env.SMTP_USER, to: m.to, replyTo: m.replyTo, subject: m.subject, text: m.text, attachments: m.attachments });
      return true;
    } catch (e) {
      console.error("[mail] smtp failure", e);
      return false;
    }
  }
  const key = process.env.RESEND_API_KEY, from = process.env.LEAD_NOTIFICATION_FROM;
  if (!key || !from) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [m.to], reply_to: m.replyTo, subject: m.subject, text: m.text, attachments: m.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString("base64") })) }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

/** Sends the lead to the team (optionally with the PDF the client received). */
export async function notifyTeam(lead: Lead, attachments?: Attachment[]): Promise<boolean> {
  const to = process.env.LEAD_NOTIFICATION_TO;
  if (!to) return false;
  const { subject, text } = mail(lead);
  return sendMail({ to, replyTo: lead.email, subject, text, attachments });
}

/** Sends the automatic preliminary reading to the person who asked for it. */
export async function sendReportToClient(lead: Lead, report: Attachment, address: string): Promise<boolean> {
  const replyTo = process.env.LEAD_NOTIFICATION_TO;
  const text = `Bonjour ${lead.firstName},

Vous trouverez en pièce jointe la lecture préliminaire BATY de l'adresse suivante :
${address}

Elle rassemble ce que les données publiques suisses disent du bruit, de la lumière, de la nature, de la desserte et du bâtiment, avec leurs sources et leur niveau de confiance. Il s'agit d'une première lecture : rien n'a été mesuré sur place.

Si vous envisagez d'acheter ce bien, répondez simplement à cet e-mail : nous vous expliquerons ce qu'une analyse approfondie peut vérifier avant une offre.

L'équipe BATY
${process.env.NEXT_PUBLIC_SITE_URL ?? "https://baty.ch"}`;
  return sendMail({ to: lead.email, replyTo, subject: `Votre lecture préliminaire BATY — ${address}`, text, attachments: [report] });
}
