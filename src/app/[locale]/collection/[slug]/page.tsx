import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { Signature } from "@/components/Signature";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { PropertyView } from "@/components/PropertyView";
import { properties, STATUS_LABEL } from "@/content/properties";
import { dimensions } from "@/content/dimensions";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => properties.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = properties.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.name} — ${p.status === "illustrative" ? "lieu de vie" : p.kind}`, description: `${p.overview} ${p.status === "illustrative" ? "Un exemple des lieux que BATY recherche pour ses clients." : ""}`.trim(), path: `/fr/collection/${p.slug}`, noindex: p.status === "illustrative" });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = properties.find((x) => x.slug === slug);
  if (!p) notFound();
  const illus = p.status === "illustrative";
  return (
    <>
      <PropertyView slug={p.slug} />
      <PageHero chapter={`06 ${p.ref}`} title={p.name} crumbs={[{ name: "Collection", path: "/fr/collection" }, { name: p.name, path: `/fr/collection/${p.slug}` }]}>
        <div className="row"><span className="badge-illus">{STATUS_LABEL[p.status]}</span><span className="mono muted">{p.area} · {p.kind}</span></div>
      </PageHero>
      <section className="wrap prop-hero" style={{ paddingBottom: "var(--section)" }}>
        <Img k={p.hero} sizes="(min-width: 1100px) 55vw, 92vw" ratio="4 / 3" caption priority />
        <div className="stack" style={{ ["--stack" as string]: "2rem" }}>
          <p className="lead">{p.overview}</p>
          <dl className="facts">{p.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}<div><dt>Prix</dt><dd>{illus ? "Non applicable — exemple éditorial" : (p.price ?? "Sur demande")}</dd></div><div><dt>Statut</dt><dd>{STATUS_LABEL[p.status]}</dd></div></dl>
          <a href="#visite" className="btn" style={{ justifySelf: "start" }}>{illus ? "Être informé de lieux similaires" : "Demander une visite"} <span className="arrow">→</span></a>
        </div>
      </section>
      <section className="section env-limestone">
        <div className="wrap page-grid">
          <aside className="page-aside stack">
            <p className="chapter"><b>A</b><span className="ch-dot">·</span>Les cinq dimensions</p>
            <div style={{ color: "var(--forest)", maxWidth: "18rem" }}><Signature values={p.scores} title={`Profil BATY — ${p.name}`} /></div>
            <p className="small muted">Lecture indicative, à confirmer sur place ; voir la méthode.</p>
          </aside>
          <table className="table dim-table">
            <thead><tr><th>Dimension</th><th>Score</th><th>Lecture</th><th>Statut</th></tr></thead>
            <tbody>{dimensions.map((d) => { const v = p.scores[d.id]; return (<tr key={d.id}><td><b>{d.n} — {d.name}</b></td><td className="num" style={{ width: "8rem" }}>{v ?? "—"}<span className="bar" style={{ width: `${v ?? 0}%` }} /></td><td className="muted">{v === null ? "Données insuffisantes — inspection nécessaire." : d.question}</td><td className="mono small">Estimé</td></tr>); })}</tbody>
          </table>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack" style={{ ["--stack" as string]: "3rem" }}>
          <p className="chapter"><b>B</b><span className="ch-dot">·</span>Galerie architecturale</p>
          <div className="gallery">{p.gallery.map((k) => <Img key={k} k={k} sizes="(min-width: 900px) 50vw, 92vw" caption />)}</div>
        </div>
      </section>
      <section className="section env-limestone">
        <div className="wrap cards-2">
          <div className="card"><p className="mono muted">Environnement et voisinage</p><p className="lead">{p.context}</p></div>
          <div className="card"><p className="mono muted">Points à examiner avant l&apos;achat</p><ul className="stack" style={{ ["--stack" as string]: "0.5rem" }}>{p.considerations.map((c) => <li key={c}>— {c}</li>)}</ul><Link className="link" href={href("method")}>Comment nous analysons un bien →</Link></div>
        </div>
      </section>
      <section id="visite" className="section dark">
        <div className="wrap page-grid">
          <div className="page-aside stack"><p className="chapter"><b>C</b><span className="ch-dot">·</span>{illus ? "Lieux similaires" : "Demander une visite"}</p><p className="h3">{illus ? "Ce profil vous parle ? Décrivez-nous ce que vous cherchez." : "Organiser une visite de ce bien."}</p></div>
          <LeadForm source="property_inquiry" event="property_inquiry_submitted" payload={{ property: `${p.ref} — ${p.name}`, illustrative: illus }} submitLabel={illus ? "Être recontacté" : "Demander une visite"} />
        </div>
      </section>
      {!illus && <JsonLd data={{ "@context": "https://schema.org", "@type": "Residence", name: p.name, url: `${site.url}/fr/collection/${p.slug}` }} />}
    </>
  );
}
