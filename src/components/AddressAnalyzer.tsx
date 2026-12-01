"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { AddressAnalysis } from "@/lib/data/analysis-types";
import Link from "next/link";
import { href } from "@/i18n/config";
import { demoAnalysis } from "@/lib/data/demo";
import { DIMENSIONS, type Dimension, type DimensionScore } from "@/lib/scoring/types";
import { track } from "@/lib/analytics/track";
import { Signature } from "./Signature";
import { LeadForm } from "./LeadForm";

type Hit = { id: string; label: string; e: number; n: number; lat: number; lon: number; featureId?: string };
type Phase = { k: "search" } | { k: "confirm"; hit: Hit } | { k: "loading"; hit: Hit } | { k: "result"; data: AddressAnalysis; hit?: Hit } | { k: "error"; message: string };

const NAMES: Record<Dimension, string> = { silence: "Silence", light: "Lumière", nature: "Nature", time: "Temps", comfort: "Confort" };
const CONF: Record<string, string> = { high: "Confiance élevée", medium: "Confiance moyenne", low: "Confiance faible" };

export function AddressAnalyzer({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const [searchState, setSearchState] = useState<"idle" | "loading" | "empty" | "unavailable">("idle");
  const [phase, setPhase] = useState<Phase>({ k: "search" });
  const started = useRef(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 3 || phase.k !== "search") return;
    if (!started.current) { started.current = true; track("address_search_started"); }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setSearchState("loading");
      try {
        const r = await fetch(`/api/address/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (!r.ok) throw new Error(String(r.status));
        const j = (await r.json()) as { results: Hit[]; mode?: string };
        if (j.mode === "demo") { setSearchState("unavailable"); setHits([]); return; }
        setHits(j.results);
        setSearchState(j.results.length ? "idle" : "empty");
        setOpen(true);
        setActive(-1);
      } catch (e) {
        if ((e as Error).name !== "AbortError") { setSearchState("unavailable"); setHits([]); }
      }
    }, 250);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, phase.k]);

  useEffect(() => { if (phase.k === "result") resultRef.current?.focus({ preventScroll: false }); }, [phase.k]);

  const short = q.trim().length < 3 || phase.k !== "search";
  const shownHits = short ? [] : hits;
  const shownState = short ? "idle" : searchState;

  const choose = (h: Hit) => { setOpen(false); setQ(h.label); setPhase({ k: "confirm", hit: h }); track("address_selected"); };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open || !shownHits.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % shownHits.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + shownHits.length) % shownHits.length); }
    else if (e.key === "Enter" && active >= 0) { e.preventDefault(); choose(shownHits[active]!); }
    else if (e.key === "Escape") setOpen(false);
  };

  async function analyze(hit: Hit) {
    setPhase({ k: "loading", hit });
    try {
      const r = await fetch("/api/address/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(hit) });
      if (r.status === 429) throw new Error("Trop d'analyses en peu de temps. Merci de réessayer dans une heure.");
      if (r.status === 502) throw new Error("Les services de données publiques ne répondent pas pour le moment. Aucune valeur n'a été inventée : réessayez dans quelques minutes.");
      if (!r.ok) throw new Error("L'analyse n'a pas pu être générée pour cette adresse.");
      const data = (await r.json()) as AddressAnalysis;
      setPhase({ k: "result", data, hit });
      track("address_analysis_completed", { mode: data.mode, available: data.living.available });
    } catch (e) {
      setPhase({ k: "error", message: e instanceof Error ? e.message : "Erreur inattendue." });
    }
  }

  const runDemo = () => { setPhase({ k: "result", data: demoAnalysis() }); track("address_analysis_completed", { mode: "demo" }); };
  const reset = () => { setPhase({ k: "search" }); setQ(""); started.current = false; };

  return (
    <div className={`analyzer ${compact ? "is-compact" : ""}`}>
      {(phase.k === "search" || phase.k === "confirm" || phase.k === "loading") && (
        <div className="an-search">
          <label htmlFor={`${uid}-q`} className="mono muted">Adresse en Suisse</label>
          <div className="an-field">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25"><circle cx="9" cy="9" r="7.25" /><path d="M9 0v4M9 14v4M0 9h4M14 9h4" /></svg>
            <input
              id={`${uid}-q`} role="combobox" aria-expanded={open && shownHits.length > 0} aria-haspopup="listbox" className="an-input" placeholder="Ex. Rue de Carouge 50, Genève" autoComplete="off" spellCheck={false}
              value={q} onChange={(e) => { setQ(e.target.value); if (phase.k !== "search") setPhase({ k: "search" }); }} onKeyDown={onKey}
              onFocus={() => shownHits.length > 0 && setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
              aria-autocomplete="list" aria-controls={`${uid}-list`} aria-activedescendant={active >= 0 ? `${uid}-o${active}` : undefined}
            />
            <span className="mono muted an-state" aria-live="polite">{shownState === "loading" ? "Recherche…" : ""}</span>
          </div>
          {open && shownHits.length > 0 && (

            <ul id={`${uid}-list`} role="listbox" className="an-list">
              {shownHits.map((h, i) => (
                <li key={h.id} id={`${uid}-o${i}`} role="option" aria-selected={i === active} onMouseDown={(e) => { e.preventDefault(); choose(h); }} onMouseEnter={() => setActive(i)}>
                  <span>{h.label}</span><span className="mono muted">{h.lat.toFixed(4)}° N · {h.lon.toFixed(4)}° E</span>
                </li>
              ))}
            </ul>
          )}
          {phase.k === "search" && q.trim().length < 3 && (
            <div className="an-empty">
              <div className="an-try">
                <span className="mono muted">Essayer</span>
                {["Rue de Carouge 50, Genève", "Route de Florissant 10, Genève", "Place du Bourg-de-Four 1, Genève"].map((ex) => (
                  <button key={ex} type="button" className="chip" onClick={() => setQ(ex)}>{ex}</button>
                ))}
              </div>
              <button type="button" className="an-demo" onClick={runDemo}>
                <span className="mono">Pas d&apos;adresse en tête ?</span>
                <span>Voir une analyse d&apos;exemple complète <span className="arrow">→</span></span>
              </button>
            </div>
          )}
          {shownState === "empty" && <p className="small muted">Aucune adresse trouvée. Essayez avec le numéro, la rue et la localité.</p>}
          {searchState === "unavailable" && (
            <div className="notice stack" style={{ ["--stack" as string]: "0.75rem" }}>
              <p>La recherche d&apos;adresses est momentanément indisponible. Réessayez dans un instant, ou découvrez le format de l&apos;analyse avec un exemple.</p>
              <button className="btn btn-ghost" type="button" onClick={runDemo}>Voir une analyse de démonstration</button>
            </div>
          )}
          {(phase.k === "confirm" || phase.k === "loading") && (
            <div className="an-confirm">
              <div className="an-pin" aria-hidden="true"><span /></div>
              <div className="stack" style={{ ["--stack" as string]: "0.35rem" }}>
                <p className="mono muted">Adresse confirmée</p>
                <p className="h3">{phase.hit.label}</p>
                <p className="mono muted">LV95 {Math.round(phase.hit.e).toLocaleString("fr-CH")} / {Math.round(phase.hit.n).toLocaleString("fr-CH")} · <a className="link" href={`https://map.geo.admin.ch/?lang=fr&E=${phase.hit.e}&N=${phase.hit.n}&zoom=10&crosshair=marker&layers=ch.bafu.laerm-strassenlaerm_tag`} target="_blank" rel="noopener">voir sur la carte fédérale ↗</a></p>
              </div>
              <button className="btn" type="button" onClick={() => analyze(phase.hit)} disabled={phase.k === "loading"}>
                {phase.k === "loading" ? "Lecture des données…" : "Analyser cette adresse"} <span className="arrow">→</span>
              </button>
            </div>
          )}
          {phase.k === "loading" && <LoadingTrace />}
        </div>
      )}

      {phase.k === "error" && (
        <div className="notice stack" role="alert">
          <p>{phase.message}</p>
          <div className="row"><button className="btn btn-ghost" onClick={reset}>Nouvelle recherche</button><button className="btn btn-ghost" onClick={runDemo}>Voir la démonstration</button></div>
        </div>
      )}

      {phase.k === "result" && <Result data={phase.data} hit={phase.hit} onReset={reset} refEl={resultRef} />}
    </div>
  );
}

function LoadingTrace() {
  return (
    <ol className="an-trace mono muted" aria-live="polite">
      {["Bruit routier et ferroviaire — OFEV", "Ensoleillement des façades — OFEN", "Eau et nature — swisstopo", "Desserte — ARE / OFT", "Bâtiment — RegBL"].map((s, i) => (
        <li key={s} style={{ ["--i" as string]: i }}><span className="tick" />{s}</li>
      ))}
    </ol>
  );
}

function fmt(v: DimensionScore["indicators"][number]) {
  if (v.value === null) return "—";
  if (v.id === "comfort.period" || v.id === "comfort.energy") return v.note ?? String(v.value);
  return `${v.value}${v.unit ? " " + v.unit : ""}`;
}

function Result({ data, hit, onReset, refEl }: { data: AddressAnalysis; hit?: Hit; onReset: () => void; refEl: React.RefObject<HTMLDivElement | null> }) {
  const [ask, setAsk] = useState(false);
  const [pdf, setPdf] = useState<"idle" | "busy" | "error">("idle");
  /** What the server needs to rebuild this analysis (scores are never sent by the client). */
  const reportReq = { label: hit?.label ?? data.address.label, e: data.address.e, n: data.address.n, lat: data.address.lat, lon: data.address.lon, featureId: hit?.featureId, demo: data.mode === "demo" };
  const download = async () => {
    setPdf("busy");
    try {
      const r = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(reportReq) });
      if (!r.ok) throw new Error(String(r.status));
      const url = URL.createObjectURL(await r.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = (r.headers.get("Content-Disposition")?.match(/filename="([^"]+)"/)?.[1]) ?? "BATY-lecture-preliminaire.pdf";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setPdf("idle");
      track("address_report_downloaded", { mode: data.mode });
    } catch {
      setPdf("error");
    }
  };
  const values = Object.fromEntries(DIMENSIONS.map((d) => [d, data.living.dimensions[d].score])) as Record<Dimension, number | null>;
  const demo = data.mode === "demo";
  return (
    <div className="an-result" ref={refEl} tabIndex={-1} aria-label="Résultat de l'analyse">
      <div className="an-head">
        <div className="stack" style={{ ["--stack" as string]: "0.6rem" }}>
          <span className={`badge-illus ${demo ? "badge-demo" : "badge-live"}`}>{demo ? "Mode démonstration — données d'exemple" : "Données publiques suisses — analyse préliminaire"}</span>
          <p className="h3">{data.address.label}</p>
          <p className="mono muted">
            {data.context.commune ? `${data.context.commune} · ` : ""}{data.context.altitude ? `${data.context.altitude} m · ` : ""}{new Date(data.generatedAt).toLocaleDateString("fr-CH")} · MÉTHODE {data.living.method}
          </p>
        </div>
        <div className="an-score">
          <p className="mono muted">Living Score / 100</p>
          {data.living.score !== null ? <p className="an-score-n num">{data.living.score}</p> : <p className="an-score-na">Données insuffisantes</p>}
          <p className="mono muted">{data.living.available} / 5 dimensions renseignées</p>
        </div>
        <Signature values={values} className="an-sig" title="Profil BATY de l'adresse" />
      </div>

      <div className="an-dims">
        {DIMENSIONS.map((d, i) => {
          const s = data.living.dimensions[d];
          return (
            <section key={d} className="an-dim" style={{ ["--i" as string]: i }} aria-labelledby={`dim-${d}`}>
              <div className="an-dim-h">
                <span className="mono muted">0{i + 1}</span>
                <h3 id={`dim-${d}`}>{NAMES[d]}</h3>
                <span className="an-dim-s num">{s.score ?? "—"}</span>
              </div>
              <div className="an-bar" aria-hidden="true"><span style={{ width: `${s.score ?? 0}%` }} /></div>
              {s.score === null && <p className="small">Données insuffisantes — aucun score n&apos;est attribué.</p>}
              <ul className="an-ind">
                {s.indicators.map((ind) => (
                  <li key={ind.id}>
                    <span>{ind.label}</span><b className="num">{fmt(ind)}</b>
                    <span className="mono muted">{ind.source}{ind.sourceDate ? ` · ${ind.sourceDate}` : ""} · {CONF[ind.confidence]} · {ind.verification === "verified" ? "Vérifié" : "Estimé"}</span>
                    {ind.note && ind.id !== "comfort.period" && ind.id !== "comfort.energy" && <span className="small muted">{ind.note}</span>}
                  </li>
                ))}
              </ul>
              {s.missing.length > 0 && <p className="small muted">Non disponible en ligne : {s.missing.join(" · ")}.</p>}
            </section>
          );
        })}
      </div>

      <details className="an-prov">
        <summary className="mono">Provenance des données ({data.providers.length})</summary>
        <ul>
          {data.providers.map((p) => (
            <li key={p.id}><span>{p.name}</span><span className="mono muted">{p.status === "ok" ? "OK" : p.status === "empty" ? "Aucune donnée à cette adresse" : p.status === "disabled" ? "Désactivé" : "Indisponible"}{p.detail ? ` — ${p.detail}` : ""}</span></li>
          ))}
        </ul>
      </details>
      <p className="notice">{data.disclaimer}</p>

      <div className="an-pdf">
        <div>
          <p className="mono muted">Votre lecture préliminaire</p>
          <p className="an-pdf-t">Gardez cette analyse en PDF : les cinq dimensions, leurs sources et ce qui reste à vérifier.</p>
          {pdf === "error" && <p className="error" role="alert">Le PDF n&apos;a pas pu être généré. Réessayez dans un instant.</p>}
        </div>
        <button className="btn" type="button" onClick={download} disabled={pdf === "busy"} aria-busy={pdf === "busy"}>{pdf === "busy" ? "Préparation du PDF…" : "Télécharger le PDF"} <span className="arrow">↓</span></button>
      </div>

      <div className="an-paths">
        <p className="mono muted">Et maintenant ?</p>
        <Link href={href("match")} className="an-path">
          <span className="mono">01 · Lifestyle Match</span>
          <span className="an-path-t">Comparer ce lieu à votre manière de vivre</span>
          <span className="small muted">7 questions, 3 minutes. Votre profil pondère les cinq dimensions.</span>
        </Link>
        <Link href={href("advisory")} className="an-path">
          <span className="mono">02 · Advisory</span>
          <span className="an-path-t">Faire vérifier ce lieu par un conseiller</span>
          <span className="small muted">Mesures sur place, trajets réels, état du bâtiment, négociation.</span>
        </Link>
      </div>

      <div className="an-next">
        {!ask ? (
          <div className="row">
            <button className="btn btn-ghost" onClick={() => setAsk(true)}>Recevoir le PDF par e-mail</button>
            <button className="btn btn-ghost" onClick={onReset}>Analyser une autre adresse</button>
          </div>
        ) : (
          <LeadForm source="address_analysis" event="consultation_requested" submitLabel="Recevoir le PDF par e-mail" messageLabel="Votre projet pour ce lieu (facultatif)" payload={{ address: data.address.label, mode: data.mode, livingScore: data.living.score, report: reportReq }} intro="Nous vous envoyons cette lecture préliminaire en PDF. Si vous envisagez d'acheter, dites-le-nous : nous vous expliquerons ce qu'une analyse approfondie peut vérifier avant une offre." />
        )}
      </div>
    </div>
  );
}
