import Link from "next/link";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getLead, updateLead } from "@/lib/leads/store";
import { LEAD_STATUS_LABEL, LEAD_STATUSES, type Lead } from "@/lib/leads/schema";
import { currentStaff } from "@/lib/admin";

async function save(formData: FormData) {
  "use server";
  const staff = await currentStaff();
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as Lead["status"];
  const note = String(formData.get("note") ?? "").trim().slice(0, 2000);
  await updateLead(id, { status: (LEAD_STATUSES as readonly string[]).includes(status) ? status : undefined, note: note ? { by: staff.email, text: note } : undefined });
  revalidatePath(`/admin/leads/${id}`);
}

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await currentStaff();
  const { id } = await params;
  const l = await getLead(id);
  if (!l) notFound();
  return (
    <div className="wrap stack" style={{ ["--stack" as string]: "2rem" }}>
      <div className="admin-bar"><Link href="/admin" className="link">← Leads</Link><span className="mono muted">{l.id}</span></div>
      <h1 className="h2">{l.firstName} {l.lastName}</h1>
      <p><a className="link" href={`mailto:${l.email}`}>{l.email}</a>{l.phone ? ` · ${l.phone}` : ""} · <span className="mono">{new Date(l.createdAt).toLocaleString("fr-CH")}</span></p>
      <pre className="summary">{l.summary}</pre>
      <details><summary className="mono">Données structurées</summary><pre className="summary">{JSON.stringify(l.payload, null, 2)}</pre></details>
      <form action={save} className="stack" style={{ maxWidth: "40rem" }}>
        <input type="hidden" name="id" value={l.id} />
        <div className="field"><label htmlFor="status">Statut</label><select id="status" name="status" defaultValue={l.status} className="input">{LEAD_STATUSES.map((s) => <option key={s} value={s}>{LEAD_STATUS_LABEL[s]}</option>)}</select></div>
        <div className="field"><label htmlFor="note">Ajouter une note interne</label><textarea id="note" name="note" className="input" /></div>
        <button className="btn">Enregistrer</button>
      </form>
      <div><p className="mono muted">Notes</p>{l.notes.map((n) => <p key={n.at} className="small" style={{ marginTop: "0.75rem" }}><span className="mono muted">{new Date(n.at).toLocaleString("fr-CH")} · {n.by}</span><br />{n.text}</p>)}</div>
    </div>
  );
}
