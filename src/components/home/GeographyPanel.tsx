"use client";
import Link from "next/link";
import { useState } from "react";
import { communes } from "@/content/communes";
import { href } from "@/i18n/config";

/** Client shell: selection state, commune list and card. The map itself is server-rendered (children). */
/** General geographic reading (lakeshore, rail stations, rural communes, dense centres). Qualitative, verified address by address. */
const LENSES = [
  { id: "lac", label: "Le lac à pied", hint: "Communes riveraines du Léman. Au-delà de Genève, Versoix, Coppet ou Nyon offrent la rive à quelques minutes, souvent avec une gare.",
    slugs: ["geneve","cologny","collonge-bellerive","corsier","anieres","hermance","pregny-chambesy","bellevue","genthod","versoix","mies","tannay","coppet","founex","crans","nyon","prangins","gland"] },
  { id: "rail", label: "Une gare proche", hint: "Communes desservies par le Léman Express ou la ligne Genève–Lausanne. Le temps porte à porte reste à calculer pour vos destinations.",
    slugs: ["geneve","lancy","carouge","chene-bourg","meyrin","vernier","satigny","russin","dardagny","genthod","versoix","mies","tannay","coppet","crans","celigny","gland","nyon"] },
  { id: "campagne", label: "La campagne", hint: "Communes rurales et viticoles : silence, horizon, espace. En contrepartie, des trajets plus longs à mesurer honnêtement.",
    slugs: ["jussy","meinier","presinge","choulex","gy","satigny","dardagny","russin","avusy","laconnex","soral","chancy","cartigny","aire-la-ville","avully","bardonnex","collex-bossy","genolier","givrins","trelex"] },
  { id: "ville", label: "La ville à pied", hint: "Centres denses où l'essentiel se fait à pied. Le bruit et la lumière y varient fortement d'une rue, voire d'un étage, à l'autre.",
    slugs: ["geneve","carouge","lancy","chene-bourg","onex","nyon"] },
] as const;

export function GeographyPanel({ children, source }: { children: React.ReactNode; source: string }) {
  const [sel, setSel] = useState("cologny");
  const [lens, setLens] = useState<string>("lac");
  const L = LENSES.find((l) => l.id === lens) ?? LENSES[0];
  const c = communes.find((x) => x.slug === sel) ?? communes[0]!;
  const onMapClick = (e: React.MouseEvent) => {
    const t = (e.target as Element).closest("[data-slug]");
    const s = t?.getAttribute("data-slug");
    if (s) setSel(s);
  };
  return (
    <div className="wrap geo-grid">
      <div className="geo-intro">
        <p className="chapter" data-reveal=""><b>05</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>La géographie de la vie</p>
        <h2 id="geo-title" className="h2" data-reveal="">Une autre manière de <span className="accent">découvrir la Suisse.</span></h2>
        <p className="lead muted" data-reveal="">Choisir un bien commence par choisir un environnement : la ville ou la campagne, le lac ou la forêt, le rail ou la route, l&apos;école à pied ou en bus.</p>

        <div className="geo-lenses" role="radiogroup" aria-label="Ce qui compte pour vous">
          <p className="mono muted">Ce qui compte pour vous</p>
          {LENSES.map((l) => (
            <button key={l.id} role="radio" aria-checked={l.id === lens} className="geo-lens" onClick={() => setLens(l.id)}>{l.label}</button>
          ))}
          <p className="small geo-hint" aria-live="polite" key={L.id}>{L.hint}</p>
        </div>

        <p className="mono muted">Explorer une commune</p>
        <div className="geo-list" role="radiogroup" aria-label="Communes">
          {communes.map((x) => (
            <button key={x.slug} role="radio" aria-checked={x.slug === sel} className="geo-chip" onClick={() => setSel(x.slug)}>
              {x.name}{x.published && <span className="geo-chip-dot" aria-label="page disponible" />}
            </button>
          ))}
        </div>

        <div className="geo-card" aria-live="polite" key={c.slug}>
          <p className="mono muted">{c.canton === "GE" ? "Canton de Genève" : "Canton de Vaud"}</p>
          <p className="h3">{c.name}</p>
          <p className="muted">{c.tagline}</p>
          {c.published ? <Link className="link-arrow link" href={href("geneva", "fr", c.slug)}>Lire la page {c.name} →</Link> : <p className="mono muted">Page locale en préparation</p>}
        </div>
        <Link href={href("match")} className="btn" data-reveal="">Trouver les lieux qui me correspondent <span className="arrow">→</span></Link>
      </div>

      <figure className="geo-map" data-sel={sel} data-lens={lens} onClick={onMapClick}>
        <style>{`${L.slugs.map((x) => `.geo-map .gm-c[data-slug="${x}"]`).join(",")}{fill:var(--gm-lens)}.geo-map[data-sel="${sel}"] .gm-c[data-slug="${sel}"]{fill:var(--gm-sel);stroke:var(--gm-sel-s);stroke-width:1.2}.geo-map[data-sel="${sel}"] .gm-pt[data-slug="${sel}"] circle{r:5;fill:var(--gm-accent);stroke:none}.geo-map[data-sel="${sel}"] .gm-pt[data-slug="${sel}"] text{fill:#fff;font-weight:500}`}</style>
        {children}
        <figcaption className="gm-legend">
          <span><i className="lg lg-lake" />Léman</span>
          <span><i className="lg lg-river" />Rhône, Arve</span>
          <span><i className="lg lg-rail" />Réseau ferré</span>
          <span><i className="lg lg-com" />Limites communales</span>
          <span><i className="lg lg-lens" />{L.label} · lecture générale</span>
          <span><i className="lg lg-pub" />Page locale publiée</span>
          <span className="gm-src">Coordonnées LV95 (km) · {source}</span>
        </figcaption>
      </figure>
    </div>
  );
}
