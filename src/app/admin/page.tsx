import Link from "next/link";
import { listLeads, storageMode } from "@/lib/leads/store";
import { LEAD_STATUS_LABEL, LEAD_STATUSES } from "@/lib/leads/schema";
import { currentStaff } from "@/lib/admin";

export default async function Admin({ searchParams }: { searchParams: Promise<{ status?: string; source?: string }> }) {
  const staff = await currentStaff();
  const { status, source } = await searchParams;
  let leads: Awaited<ReturnType<typeof listLeads>> = [];
  let error = "";
  try { leads = await listLeads(); } catch (e) { error = e instanceof Error ? e.message : "Erreur"; }
  const shown = leads.filter((l) => (!status || l.status === status) && (!source || l.source === source));
  return (
    <div className="wrap">
      <div className="admin-bar"><b className="logo">BATY <small>BACK-OFFICE</small></b><span className="mono muted">{staff.email} · {staff.role} · stockage : {storageMode()}</span></div>
      {error && <p className="error">Stockage indisponible : {error}</p>}
      <div className="between" style={{ marginBottom: "1.5rem" }}>
        <form className="row">
          <select name="status" defaultValue={status ?? ""} className="input" style={{ width: "auto" }}><option value="">Tous les statuts</option>{LEAD_STATUSES.map((s) => <option key={s} value={s}>{LEAD_STATUS_LABEL[s]}</option>)}</select>
          <select name="source" defaultValue={source ?? ""} className="input" style={{ width: "auto" }}><option value="">Toutes les sources</option>{["lifestyle_match", "address_analysis", "property_inquiry", "contact", "consultation"].map((s) => <option key={s}>{s}</option>)}</select>
          <button className="btn btn-ghost">Filtrer</button>
        </form>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download from an API route */}
        {staff.role === "admin" && <a className="btn" href="/api/admin/export">Exporter (CSV)</a>}
      </div>
      <table className="table">
        <thead><tr><th>Date</th><th>Prénom</th><th>Source</th><th>Résumé</th><th>Statut</th></tr></thead>
        <tbody>
          {shown.map((l) => (
            <tr key={l.id}>
              <td className="mono">{new Date(l.createdAt).toLocaleString("fr-CH")}</td>
              <td><Link className="link" href={`/admin/leads/${l.id}`}>{l.firstName} {l.lastName}</Link></td>
              <td className="mono">{l.source}</td>
              <td className="small muted">{l.summary.split("\n").slice(1, 3).join(" · ")}</td>
              <td><span className="status">{LEAD_STATUS_LABEL[l.status]}</span></td>
            </tr>
          ))}
          {!shown.length && <tr><td colSpan={5} className="muted">Aucun lead.</td></tr>}
        </tbody>
      </table>
      <p className="small muted" style={{ marginTop: "2rem" }}>Collection, contenus éditoriaux et traductions : gérés dans le code (src/content) en v0.1 — voir docs/BACK_OFFICE.md pour l&apos;intégration CMS prévue.</p>
    </div>
  );
}
