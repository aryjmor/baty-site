"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { leadInput, type LeadInput } from "@/lib/leads/schema";
import { href } from "@/i18n/config";
import { track, type AnalyticsEvent } from "@/lib/analytics/track";

type Props = {
  source: LeadInput["source"];
  payload?: Record<string, unknown>;
  submitLabel?: string;
  messageLabel?: string;
  event?: AnalyticsEvent;
  intro?: string;
};

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; reference: string } | { kind: "error"; message: string };

export function LeadForm({ source, payload = {}, submitLabel = "Envoyer ma demande", messageLabel = "Ce que vous aimeriez nous dire (facultatif)", event = "advisory_lead_submitted", intro }: Props) {
  const id = useId();
  const [values, setValues] = useState({ firstName: "", email: "", phone: "", message: "", consent: false, company: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const validateField = (k: "firstName" | "email" | "phone") => {
    const r = leadInput.shape[k].safeParse(values[k]);
    setErrors((er) => ({ ...er, [k]: r.success ? "" : (r.error.issues[0]?.message ?? "") }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { ...values, source, payload };
    const parsed = leadInput.safeParse(body);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setState({ kind: "sending" });
    try {
      const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = (await r.json().catch(() => null)) as { ok?: boolean; reference?: string; error?: string; fieldErrors?: Record<string, string> } | null;
      if (r.ok && j?.ok) {
        setState({ kind: "done", reference: j.reference ?? "" });
        track(event, { source });
        return;
      }
      if (j?.fieldErrors) setErrors(j.fieldErrors);
      setState({ kind: "error", message: j?.error ?? "Votre demande n'a pas pu être envoyée. Rien n'a été transmis." });
    } catch {
      setState({ kind: "error", message: "Le service d'envoi est injoignable. Votre demande n'a pas été transmise — vous pouvez réessayer, ou nous écrire directement." });
    }
  }

  if (state.kind === "done")
    return (
      <div className="lead-done" role="status">
        <p className="mono muted">Demande reçue{state.reference ? ` — réf. ${state.reference}` : ""}</p>
        <p className="h3">Merci. Votre demande est entre de bonnes mains.</p>
        <p className="muted">Un conseiller BATY reprend contact avec vous par e-mail. Vous n’avez rien d’autre à faire.</p>
      </div>
    );

  const err = (k: string) => (errors[k] ? <p className="error" id={`${id}-${k}-e`}>{errors[k]}</p> : null);
  return (
    <form className="lead-form" onSubmit={submit} noValidate aria-busy={state.kind === "sending"}>
      {intro && <p className="muted">{intro}</p>}
      <div className="lead-grid">
        <div className="field">
          <label htmlFor={`${id}-fn`}>Prénom</label>
          <input id={`${id}-fn`} className="input" autoComplete="given-name" value={values.firstName} onChange={set("firstName")} onBlur={() => validateField("firstName")} aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? `${id}-firstName-e` : undefined} required />
          {err("firstName")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-em`}>E-mail</label>
          <input id={`${id}-em`} className="input" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={() => values.email && validateField("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-e` : undefined} required />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-ph`}>Téléphone <span className="muted">(facultatif)</span></label>
          <input id={`${id}-ph`} className="input" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} onBlur={() => values.phone && validateField("phone")} aria-invalid={!!errors.phone} />
          {err("phone")}
        </div>
        <div className="field lead-wide">
          <label htmlFor={`${id}-msg`}>{messageLabel}</label>
          <textarea id={`${id}-msg`} className="input" value={values.message} onChange={set("message")} maxLength={2000} />
        </div>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-co`}>Société</label>
        <input id={`${id}-co`} tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
      </div>
      <label className="check">
        <input type="checkbox" checked={values.consent} onChange={set("consent")} aria-invalid={!!errors.consent} />
        <span>J’accepte que BATY utilise ces informations pour répondre à ma demande, conformément à la <Link className="link" href={href("privacy")}>politique de confidentialité</Link>. Aucune newsletter sans votre accord.</span>
      </label>
      {err("consent")}
      {state.kind === "error" && <p className="error" role="alert">{state.message}</p>}
      <div className="row">
        <button className="btn" type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Envoi en cours…" : submitLabel} <span className="arrow">→</span>
        </button>
        <span className="mono muted">Réponse personnelle, sans démarchage</span>
      </div>
    </form>
  );
}
