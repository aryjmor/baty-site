"use client";
import Image from "next/image";
import { large, type ImageKey } from "@/content/images";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildProfile, emptyAnswers, FINANCING, fmtChf, PRIORITIES, PROJECTS, TIMINGS, type MatchAnswers, type PriorityId } from "@/lib/lifestyle/profile";
import { DIMENSIONS } from "@/lib/scoring/types";
import { track } from "@/lib/analytics/track";
import { Signature } from "./Signature";
import { LeadForm } from "./LeadForm";

const STEPS = ["Votre projet", "Votre géographie", "Votre budget", "Vos priorités", "Votre calendrier", "Votre profil", "Contact"];
const KEY = "baty.match.v1";
const PLACES = ["Genève (ville)", "Rive gauche", "Rive droite", "Campagne genevoise", "Nyon et La Côte", "Lausanne", "Canton de Vaud"];
const BUDGETS = [1_000_000, 1_500_000, 2_000_000, 3_000_000, 4_000_000, 6_000_000, 8_000_000, 12_000_000];
const DIM_FR = { silence: "Silence", light: "Lumière", nature: "Nature", time: "Temps", comfort: "Confort" } as const;

export function LifestyleMatch() {
  const [initialCommute, setInitialCommute] = useState<number | undefined>();
  const [step, setStep] = useState(0);
  const [a, setA] = useState<MatchAnswers>(emptyAnswers);
  const [restored, setRestored] = useState(false);
  const [placeInput, setPlaceInput] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const didRestore = useRef(false);

  // Restoring from localStorage must happen after hydration (server has no storage).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (didRestore.current) return;
    didRestore.current = true;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) { const s = JSON.parse(saved) as { a: MatchAnswers; step: number }; setA({ ...emptyAnswers(), ...s.a }); setStep(Math.min(s.step, 5)); setRestored(true); }
      const t = Number(new URLSearchParams(window.location.search).get("trajet"));
      if (t > 0 && t <= 180) { setInitialCommute(t); if (!saved) setA((x) => ({ ...x, priorities: { ...x.priorities, commute: 2 } })); }
    } catch { /* storage unavailable: no resume, still works */ }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ a, step })); } catch { /* ignore */ } }, [a, step]);

  const go = (n: number) => {
    if (!started.current) { started.current = true; track("lifestyle_match_started"); }
    if (n > step) track("lifestyle_step_completed", { step: step + 1 });
    if (n === 5) track("lifestyle_match_completed");
    setStep(n);
    requestAnimationFrame(() => { heading.current?.focus(); heading.current?.scrollIntoView({ block: "center", behavior: "smooth" }); });
  };
  const reset = () => { try { localStorage.removeItem(KEY); } catch {} setA(emptyAnswers()); setStep(0); setRestored(false); };
  const profile = useMemo(() => buildProfile(a), [a]);
  const togglePlace = (p: string) => setA((x) => ({ ...x, places: x.places.includes(p) ? x.places.filter((y) => y !== p) : [...x.places, p] }));
  const setPrio = (id: PriorityId, v: 0 | 1 | 2) => setA((x) => ({ ...x, priorities: { ...x.priorities, [id]: v } }));

  const payload = {
    project: PROJECTS.find((p) => p.id === a.project)?.label,
    places: a.places, openToSuggestions: a.openToSuggestions, reference: a.reference,
    budget: a.budgetUndisclosed ? "Non précisé" : a.budgetMin || a.budgetMax ? `${a.budgetMin ? fmtChf(a.budgetMin) : "—"} – ${a.budgetMax ? fmtChf(a.budgetMax) : "—"}` : undefined,
    financing: FINANCING.find((f) => f.id === a.financing)?.label,
    timing: TIMINGS.find((t) => t.id === a.timing)?.label,
    essentials: PRIORITIES.filter((p) => a.priorities[p.id] === 2).map((p) => p.label),
    important: PRIORITIES.filter((p) => a.priorities[p.id] === 1).map((p) => p.label),
    weights: profile.weights, profileSummary: profile.summary, criteria: profile.criteria,
  };

  return (
    <div className="match-shell">
      <aside className="match-side">
        <p className="mono muted">BATY Lifestyle Match · 2 à 3 minutes</p>
        <div className="match-progress" aria-hidden="true" style={{ marginTop: "1.25rem" }}>{STEPS.map((s, i) => <span key={s} data-on={i <= step} />)}</div>
        <ol className="match-steps" aria-label="Étapes">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} data-done={i < step}>
              <span className="mono">0{i + 1}</span>
              {i < step && i < 5 ? <button className="link" onClick={() => go(i)}>{s}</button> : <span>{s}</span>}
            </li>
          ))}
        </ol>
        <div className="match-sig">
          <Signature values={profile.weights} revealed={Math.min(5, step + 1)} labels="names" title="Votre Profil BATY en construction" />
          <p className="mono muted">Votre Profil BATY se dessine à chaque réponse</p>
        </div>
        {restored && step < 6 && <p className="small muted" style={{ marginTop: "1rem" }}>Nous avons repris là où vous vous étiez arrêté. <button className="link" onClick={reset}>Recommencer</button></p>}
        <p className="small muted" style={{ marginTop: "1rem" }}>Vos réponses restent sur cet appareil tant que vous ne les envoyez pas. Aucune question n&apos;est obligatoire.</p>
      </aside>

      <div className="match-main">
        <p className="mono match-count" aria-live="polite">Étape {step + 1} / {STEPS.length} · {STEPS[step]}</p>
        {step === 0 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">Quel est votre projet immobilier ?</h2>
            <div className="choices" role="radiogroup" aria-label="Projet">
              {PROJECTS.map((p, i) => (
                <button key={p.id} role="radio" aria-checked={a.project === p.id} className="choice" onClick={() => { setA((x) => ({ ...x, project: p.id })); }}>
                  <span>{p.label}</span><span className="k">0{i + 1}</span>
                </button>
              ))}
            </div>
            <Nav onNext={() => go(1)} />
          </div>
        )}

        {step === 1 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">Où aimeriez-vous vivre ?</h2>
            <div className="chips" aria-label="Secteurs">
              {[...PLACES, ...a.places.filter((p) => !PLACES.includes(p))].map((p) => <button key={p} className="chip" aria-pressed={a.places.includes(p)} onClick={() => togglePlace(p)}>{p}</button>)}
            </div>
            <form className="row" onSubmit={(e) => { e.preventDefault(); const v = placeInput.trim(); if (v && !a.places.includes(v)) togglePlace(v); setPlaceInput(""); }}>
              <div className="field" style={{ flex: 1, minWidth: "14rem" }}>
                <label htmlFor="m-place">Une commune ou un quartier précis</label>
                <input id="m-place" className="input" value={placeInput} onChange={(e) => setPlaceInput(e.target.value)} placeholder="Ex. Chêne-Bougeries" maxLength={60} />
              </div>
              <button className="btn btn-ghost" style={{ alignSelf: "end" }} type="submit">Ajouter</button>
            </form>
            <label className="check"><input type="checkbox" checked={a.openToSuggestions} onChange={(e) => setA((x) => ({ ...x, openToSuggestions: e.target.checked }))} /><span>Je suis ouvert à vos recommandations de secteurs.</span></label>
            <div className="field">
              <label htmlFor="m-ref">Lieu de travail ou destination fréquente (facultatif)</label>
              <input id="m-ref" className="input" value={a.reference ?? ""} onChange={(e) => setA((x) => ({ ...x, reference: e.target.value.slice(0, 120) }))} placeholder={initialCommute ? `Idéalement à moins de ${initialCommute} min` : "Ex. Gare Cornavin, Nations, Lausanne"} />
            </div>
            <Nav onBack={() => go(0)} onNext={() => go(2)} />
          </div>
        )}

        {step === 2 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">Quel budget envisagez-vous ?</h2>
            <div className="choices two">
              <div className="field">
                <label htmlFor="m-bmin">Budget minimum</label>
                <select id="m-bmin" className="input" value={a.budgetMin ?? ""} disabled={a.budgetUndisclosed} onChange={(e) => setA((x) => ({ ...x, budgetMin: Number(e.target.value) || undefined }))}>
                  <option value="">—</option>{BUDGETS.map((b) => <option key={b} value={b}>{fmtChf(b)}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="m-bmax">Budget maximum</label>
                <select id="m-bmax" className="input" value={a.budgetMax ?? ""} disabled={a.budgetUndisclosed} onChange={(e) => setA((x) => ({ ...x, budgetMax: Number(e.target.value) || undefined }))}>
                  <option value="">—</option>{BUDGETS.map((b) => <option key={b} value={b}>{fmtChf(b)}</option>)}<option value={20_000_000}>Au-delà de CHF 12&apos;000&apos;000</option>
                </select>
              </div>
            </div>
            {a.budgetMin && a.budgetMax && a.budgetMin > a.budgetMax && <p className="error" role="alert">Le minimum dépasse le maximum.</p>}
            <label className="check"><input type="checkbox" checked={a.budgetUndisclosed} onChange={(e) => setA((x) => ({ ...x, budgetUndisclosed: e.target.checked }))} /><span>Je préfère ne pas préciser pour le moment.</span></label>
            <fieldset className="stack" style={{ border: 0, padding: 0, ["--stack" as string]: "0.6rem" }}>
              <legend className="small muted" style={{ marginBottom: "0.6rem" }}>Financement (facultatif)</legend>
              <div className="chips">{FINANCING.map((f) => <button key={f.id} className="chip" aria-pressed={a.financing === f.id} onClick={() => setA((x) => ({ ...x, financing: x.financing === f.id ? undefined : f.id }))}>{f.label}</button>)}</div>
            </fieldset>
            <Nav onBack={() => go(1)} onNext={() => go(3)} />
          </div>
        )}

        {step === 3 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">Qu&apos;est-ce qui compte vraiment pour vous ?</h2>
            <div className="prio">
              {PRIORITIES.map((p) => (
                <div key={p.id} className="prio-row">
                  <span id={`pl-${p.id}`}>{p.label}</span>
                  <div className="seg" role="radiogroup" aria-labelledby={`pl-${p.id}`}>
                    {(["Indifférent", "Important", "Essentiel"] as const).map((l, v) => (
                      <button key={l} role="radio" aria-checked={(a.priorities[p.id] ?? 0) === v} onClick={() => setPrio(p.id, v as 0 | 1 | 2)}>{l}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Nav onBack={() => go(2)} onNext={() => go(4)} />
          </div>
        )}

        {step === 4 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">À quel horizon ?</h2>
            <div className="choices" role="radiogroup" aria-label="Calendrier">
              {TIMINGS.map((t, i) => <button key={t.id} role="radio" aria-checked={a.timing === t.id} className="choice" onClick={() => setA((x) => ({ ...x, timing: t.id }))}><span>{t.label}</span><span className="k">0{i + 1}</span></button>)}
            </div>
            <Nav onBack={() => go(3)} onNext={() => go(5)} nextLabel="Voir mon profil" />
          </div>
        )}

        {step === 5 && (
          <div className="match-step profile">
            <p className="mono muted">Votre BATY Living Profile · profil {profile.completeness}% renseigné</p>
            <h2 ref={heading} tabIndex={-1} className="match-q">{profile.dominant ? <>Votre priorité : <span className="accent">{DIM_FR[profile.dominant].toLowerCase()}.</span></> : <>Un profil <span className="accent">encore ouvert.</span></>}</h2>
            <div className="profile-top">
              <Signature values={profile.weights} title="Distribution de vos priorités" />
              <div className="dist" aria-label="Distribution des priorités">
                {DIMENSIONS.map((d) => <div key={d}><span>{DIM_FR[d]}</span><i style={{ width: `${profile.weights[d]}%` }} /><span className="mono num">{profile.weights[d]}%</span></div>)}
              </div>
            </div>
            <p className="lead">{profile.summary}</p>
            {profile.criteria.length > 0 && (
              <div className="card"><p className="mono muted">Critères de recherche proposés</p><ul className="stack" style={{ ["--stack" as string]: "0.4rem" }}>{profile.criteria.map((c) => <li key={c}>— {c}</li>)}</ul></div>
            )}
            {profile.unknownPlaces.length > 0 && (
              <p className="notice">
                {profile.unknownPlaces.join(", ")} : BATY ne publie pas encore de lecture de secteur pour {profile.unknownPlaces.length > 1 ? "ces lieux" : "ce lieu"}. Nos analyses couvrent aujourd&apos;hui Genève et l&apos;arc lémanique vaudois ; un conseiller peut toutefois étudier votre recherche.
              </p>
            )}
            {profile.areas.length > 0 && (
              <section className="lm-areas" aria-labelledby="lm-areas-t">
                <h3 id="lm-areas-t" className="h3">Votre futur lieu de vie <span className="accent">se dessine.</span></h3>
                <p className="small muted">Pistes de secteurs issues de vos priorités et des caractéristiques générales de chaque secteur. Ce n&apos;est ni un classement ni un score : rien n&apos;est mesuré à une adresse précise à ce stade.</p>
                <ul className="lm-area-list">
                  {profile.areas.map((x, i) => {
                    const pool = REGION_IMG[x.region] ?? ["lake1"];
                    const seen = profile.areas.slice(0, i).filter((y) => y.region === x.region).length;
                    const im = large(pool[seen % pool.length]!);
                    return (
                      <li key={x.name} className="lm-area">
                        <div className="lm-area-img"><Image src={im.src} alt="" fill sizes="(min-width: 900px) 22vw, 90vw" /></div>
                        <p className="mono muted">{x.region}</p>
                        <p className="lm-area-name">{x.name}</p>
                        {x.matches.length > 0 && <p className="lm-area-fit">Correspond à : {x.matches.map((d) => DIM_FR[d]).join(" · ")}</p>}
                        <p className="small">{x.why}</p>
                      </li>
                    );
                  })}
                </ul>
                <div className="lm-unknown">
                  <p className="mono muted">Ce que nous ne savons pas encore</p>
                  <ul className="small muted"><li>Le bruit, la lumière et la vue à une adresse précise</li><li>Vos temps de trajet réels, porte-à-porte</li><li>Les biens effectivement disponibles dans votre budget</li></ul>
                </div>
                <button className="btn" onClick={() => go(6)}>Confier ma recherche à BATY <span className="arrow">→</span></button>
              </section>
            )}
            <div className="card"><p className="mono muted">Prochaine étape suggérée</p><p className="h3">{profile.nextAction.label}</p><p className="muted">{profile.nextAction.detail}</p></div>
            <div className="match-nav"><button className="btn btn-ghost" onClick={() => go(3)}>Ajuster mes priorités</button><button className="btn" onClick={() => go(6)}>Recevoir mon profil complet <span className="arrow">→</span></button></div>
          </div>
        )}

        {step === 6 && (
          <div className="match-step">
            <h2 ref={heading} tabIndex={-1} className="match-q">Où pouvons-nous vous écrire ?</h2>
            <p className="muted">Nous vous adressons votre profil complet et, si vous le souhaitez, proposons un premier entretien avec un conseiller. Seuls votre nom et votre e-mail sont nécessaires.</p>
            <LeadForm source="lifestyle_match" payload={payload} submitLabel="Recevoir mon profil" event="advisory_lead_submitted" messageLabel="Autre chose à nous dire ? (facultatif)" />
            <div><button className="link" onClick={() => go(5)}>← Revenir à mon profil</button></div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Editorial landscape per region (concept imagery, not a specific property). */
const REGION_IMG: Record<string, ImageKey[]> = { "Genève (ville)": ["lake2", "interior1"], "Rive gauche": ["villa2", "path4", "villa1"], "Rive droite": ["lake5", "path2", "lake4"], "Campagne genevoise": ["path1", "path6"], "Nyon et La Côte": ["lake1", "lake6"], "Lausanne": ["lake6", "lake1"] };

function Nav({ onBack, onNext, nextLabel = "Continuer" }: { onBack?: () => void; onNext: () => void; nextLabel?: string }) {
  return (
    <div className="match-nav">
      {onBack ? <button className="btn btn-ghost" onClick={onBack}>Retour</button> : <span />}
      <div className="row"><button className="link muted small" onClick={onNext}>Passer</button><button className="btn" onClick={onNext}>{nextLabel} <span className="arrow">→</span></button></div>
    </div>
  );
}
