import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Lead, LeadInput } from "./schema";

/**
 * Lead storage.
 * - Production: Supabase/PostgreSQL through PostgREST with the service-role key (server only).
 *   Schema and row-level security: supabase/schema.sql.
 * - Development only: a local JSON file (.data/leads.json). Refused in production so a
 *   misconfigured deployment fails loudly instead of losing leads.
 */
export class StorageNotConfigured extends Error {}

const sb = () => {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url: url.replace(/\/$/, "") + "/rest/v1", key } : null;
};
const sbHeaders = (key: string) => ({ apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" });

const FILE = path.join(process.cwd(), ".data", "leads.json");
const devAllowed = () => process.env.NODE_ENV !== "production";
async function readFile(): Promise<Lead[]> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")) as Lead[]; } catch { return []; }
}
async function writeFile(leads: Lead[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(leads, null, 2));
}

type Row = { id: string; created_at: string; source: Lead["source"]; first_name: string; email: string; phone: string | null; message: string | null; payload: Record<string, unknown>; status: Lead["status"]; summary: string; notes: Lead["notes"] };
const fromRow = (r: Row): Lead => ({ id: r.id, createdAt: r.created_at, source: r.source, firstName: r.first_name, lastName: String((r.payload as Record<string, unknown>)?.lastName ?? ""), subject: String((r.payload as Record<string, unknown>)?.subject ?? ""), email: r.email, phone: r.phone ?? "", message: r.message ?? "", payload: r.payload, status: r.status, summary: r.summary, notes: r.notes ?? [] });

export function storageMode(): "supabase" | "file" | "none" {
  if (sb()) return "supabase";
  return devAllowed() ? "file" : "none";
}

/** A lead object that is not stored anywhere (email-only mode). */
export function draftLead(input: Omit<LeadInput, "consent" | "company">, summary: string): Lead {
  return { ...input, id: randomUUID(), createdAt: new Date().toISOString(), status: "new", summary, notes: [] };
}

export async function createLead(input: Omit<LeadInput, "consent" | "company">, summary: string): Promise<Lead> {
  const lead: Lead = { ...input, id: randomUUID(), createdAt: new Date().toISOString(), status: "new", summary, notes: [] };
  const c = sb();
  if (c) {
    const r = await fetch(`${c.url}/leads`, {
      method: "POST",
      headers: sbHeaders(c.key),
      body: JSON.stringify({ id: lead.id, source: lead.source, first_name: lead.firstName, email: lead.email, phone: lead.phone || null, message: lead.message || null, payload: { ...lead.payload, lastName: lead.lastName, subject: lead.subject, contactPref: lead.contactPref }, status: lead.status, summary }),
    });
    if (!r.ok) throw new Error(`Supabase insert failed: ${r.status}`);
    return lead;
  }
  if (!devAllowed()) throw new StorageNotConfigured("Lead storage is not configured");
  const all = await readFile();
  all.unshift(lead);
  await writeFile(all);
  return lead;
}

export async function listLeads(): Promise<Lead[]> {
  const c = sb();
  if (c) {
    const r = await fetch(`${c.url}/leads?select=*&order=created_at.desc&limit=500`, { headers: sbHeaders(c.key), cache: "no-store" });
    if (!r.ok) throw new Error(`Supabase select failed: ${r.status}`);
    return ((await r.json()) as Row[]).map(fromRow);
  }
  if (!devAllowed()) throw new StorageNotConfigured("Lead storage is not configured");
  return readFile();
}

export async function getLead(id: string) {
  return (await listLeads()).find((l) => l.id === id) ?? null;
}

export async function updateLead(id: string, patch: { status?: Lead["status"]; note?: { by: string; text: string } }): Promise<Lead | null> {
  const current = await getLead(id);
  if (!current) return null;
  const notes = patch.note ? [...current.notes, { at: new Date().toISOString(), ...patch.note }] : current.notes;
  const next: Lead = { ...current, status: patch.status ?? current.status, notes };
  const c = sb();
  if (c) {
    const r = await fetch(`${c.url}/leads?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: sbHeaders(c.key), body: JSON.stringify({ status: next.status, notes }) });
    if (!r.ok) throw new Error(`Supabase update failed: ${r.status}`);
    return next;
  }
  const all = await readFile();
  await writeFile(all.map((l) => (l.id === id ? next : l)));
  return next;
}
