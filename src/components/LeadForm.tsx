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
  /** Full contact form: adds the subject list and the preferred contact channel. */
  full?: boolean;
  /** Pre-selected subject (full form only). */
  defaultSubject?: string;
};

export const SUBJECTS = [
  "Trouver un bien à acheter",
  "Accompagnement BATY Advisory",
  "Analyse d'une adresse",
  "Question sur un bien de la collection",
  "Presse ou partenariat",
  "Autre demande",
] as const;

/** Subject pre-selected from where the form is shown. */
const SUBJECT_BY_SOURCE: Record<LeadInput["source"], string> = {
  lifestyle_match: "Trouver un bien à acheter",
  address_analysis: "Analyse d'une adresse",
  property_inquiry: "Question sur un bien de la collection",
  consultation: "Accompagnement BATY Advisory",
  contact: "",
};

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; reference: string; reportSent?: boolean } | { kind: "error"; message: string };

export function LeadForm({ source, payload = {}, submitLabel = "Envoyer ma demande", messageLabel = "Ce que vous aimeriez nous dire (facultatif)", event = "advisory_lead_submitted", intro, full = true, defaultSubject }: Props) {
  const id = useId();
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", phone: "", subject: defaultSubject ?? SUBJECT_BY_SOURCE[source], contactPref: "email" as "email" | "phone", message: "", consent: false, company: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const v = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const validateField = (k: "firstName" | "lastName" | "email" | "phone") => {
    const r = leadInput.shape[k].safeParse(values[k]);
    setErrors((er) => ({ ...er, [k]: r.success ? "" : (r.error.issues[0]?.message ?? "") }));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { contactPref, subject, ...rest } = values;
    const body = { ...rest, source, payload, ...(full ? { subject, contactPref } : {}) };
    const parsed = leadInput.safeParse(body);
    const found: Record<string, string> = parsed.success ? {} : Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    if (full && !subject) found.subject = "Merci de choisir un sujet.";
    if (full && contactPref === "phone" && !values.phone) found.phone = "Indiquez un numéro pour être rappelé.";
    if (Object.keys(found).length) {
      setErrors(found);
      const FIELD_ID: Record<string, string> = { firstName: "fn", lastName: "ln", email: "em", phone: "ph", subject: "sub" };
      const first = FIELD_ID[Object.keys(found)[0] ?? ""];
      if (first) document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setState({ kind: "sending" });
    try {
      const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = (await r.json().catch(() => null)) as { ok?: boolean; reference?: string; reportSent?: boolean; error?: string; fieldErrors?: Record<string, string> } | null;
      if (r.ok && j?.ok) {
        setState({ kind: "done", reference: j.reference ?? "", reportSent: !!j.reportSent });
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
        {state.reportSent ? (
          <>
            <p className="h3">C&apos;est envoyé. Votre lecture préliminaire est dans votre boîte e-mail.</p>
            <p className="muted">Pensez à vérifier vos indésirables. Si vous envisagez d&apos;acheter, répondez simplement à l&apos;e-mail.</p>
          </>
        ) : (
          <>
            <p className="h3">Merci. Votre demande est entre de bonnes mains.</p>
            <p className="muted">BATY vous répond par e-mail. Vous n’avez rien d’autre à faire.</p>
          </>
        )}
      </div>
    );

  const err = (k: string) => (errors[k] ? <p className="error" id={`${id}-${k}-e`}>{errors[k]}</p> : null);
  return (
    <form className="lead-form" onSubmit={submit} noValidate aria-busy={state.kind === "sending"}>
      {intro && <p className="muted">{intro}</p>}
      <div className="lead-grid">
        <div className="field">
          <label htmlFor={`${id}-fn`}>Prénom <span className="req" aria-hidden="true">*</span></label>
          <input id={`${id}-fn`} className="input" autoComplete="given-name" value={values.firstName} onChange={set("firstName")} onBlur={() => values.firstName && validateField("firstName")} aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? `${id}-firstName-e` : undefined} required />
          {err("firstName")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-ln`}>Nom <span className="req" aria-hidden="true">*</span></label>
          <input id={`${id}-ln`} className="input" autoComplete="family-name" value={values.lastName} onChange={set("lastName")} onBlur={() => values.lastName && validateField("lastName")} aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? `${id}-lastName-e` : undefined} required />
          {err("lastName")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-em`}>E-mail <span className="req" aria-hidden="true">*</span></label>
          <input id={`${id}-em`} className="input" type="email" inputMode="email" autoComplete="email" placeholder="nom@exemple.ch" value={values.email} onChange={set("email")} onBlur={() => values.email && validateField("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-e` : undefined} required />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-ph`}>Téléphone {!(full && values.contactPref === "phone") && <span className="muted">(facultatif)</span>}</label>
          <input id={`${id}-ph`} className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="+41 22 000 00 00" value={values.phone} onChange={set("phone")} onBlur={() => values.phone && validateField("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-e` : undefined} />
          {err("phone")}
        </div>
        {full && (
          <>
            <div className="field lead-wide">
              <label htmlFor={`${id}-sub`}>Sujet <span className="req" aria-hidden="true">*</span></label>
              <div className="select">
                <select id={`${id}-sub`} className="input" value={values.subject} onChange={set("subject")} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? `${id}-subject-e` : undefined} required>
                  <option value="" disabled>Choisir un sujet</option>
                  {SUBJECTS.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
              </div>
              {err("subject")}
            </div>
            <fieldset className="field lead-wide lead-pref">
              <legend className="label">Je préfère être contacté par</legend>
              <div className="lead-pref-opts">
                {([["email", "E-mail"], ["phone", "Téléphone"]] as const).map(([v, l]) => (
                  <label key={v} className="pref">
                    <input type="radio" name={`${id}-pref`} value={v} checked={values.contactPref === v} onChange={() => setValues((s) => ({ ...s, contactPref: v }))} />
                    <span>{l}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <div className="field lead-wide">
          <label htmlFor={`${id}-msg`}>{messageLabel}</label>
          <textarea id={`${id}-msg`} className="input" value={values.message} onChange={set("message")} maxLength={2000} placeholder={full ? "Votre projet, le secteur recherché, votre calendrier…" : undefined} />
          {full && <p className="lead-count mono muted" aria-live="polite">{values.message.length} / 2000</p>}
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
        <span className="mono muted">* Champs obligatoires · Réponse personnelle, sans démarchage</span>
      </div>
    </form>
  );
}
