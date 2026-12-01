import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { communes } from "@/content/communes";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => communes.filter((c) => c.published).map((c) => ({ commune: c.slug }));
export async function generateMetadata({ params }: { params: Promise<{ commune: string }> }) {
  const { commune } = await params;
  const c = communes.find((x) => x.slug === commune && x.published);
  return c ? pageMeta({ title: `Vivre à ${c.name} : environnement, mobilité, immobilier`, description: `${c.tagline} Les repères BATY pour acheter à ${c.name} : cadre de vie, desserte, nature, habitat et points d'attention.`, path: `/fr/geneve/${c.slug}` }) : {};
}

export default async function Page({ params }: { params: Promise<{ commune: string }> }) {
  const { commune } = await params;
  const c = communes.find((x) => x.slug === commune && x.published);
  if (!c) notFound();
  const sections = [["Cadre de vie", c.character], ["Mobilité", c.mobility], ["Nature", c.nature], ["Habitat", c.housing]] as const;
  return (
    <>
      <PageHero chapter={`05 ${c.canton === "GE" ? "Canton de Genève" : "Canton de Vaud"}`} title={<>Vivre à <span className="accent">{c.name}.</span></>} lead={c.tagline} crumbs={[{ name: "Genève", path: "/fr/geneve" }, { name: c.name, path: `/fr/geneve/${c.slug}` }]} />
      <div className="wrap page-grid" style={{ paddingBottom: "var(--section)" }}>
        <aside className="page-aside stack">
          <p className="mono muted">Analyser une adresse à {c.name}</p>
          <Link href={href("analysis")} className="btn">Analyser une adresse <span className="arrow">→</span></Link>
          <Link href={href("match")} className="link">Ce secteur me correspond-il ? →</Link>
          <p className="notice">Contenu éditorial général. Les conditions varient fortement d&apos;une rue à l&apos;autre : seule une analyse à l&apos;adresse permet de conclure.</p>
        </aside>
        <div className="longform">
          {sections.map(([h, t]) => t && <section key={h}><h2>{h}</h2><p>{t}</p></section>)}
          {c.considerations && <><h2>Points d&apos;attention avant d&apos;acheter</h2><ul>{c.considerations.map((x) => <li key={x}>{x}</li>)}</ul></>}
          <h2>Données officielles utiles</h2>
          <ul>
            <li><a href="https://ge.ch/sitg/" rel="noopener">SITG — Système d&apos;information du territoire à Genève</a></li>
            <li><a href={`https://map.geo.admin.ch/?lang=fr&layers=ch.bafu.laerm-strassenlaerm_tag,ch.are.gueteklassen_oev`} rel="noopener">Géoportail fédéral — bruit routier et desserte</a></li>
            <li><a href="https://www.housing-stat.ch/fr/" rel="noopener">OFS — Registre des bâtiments et des logements</a></li>
          </ul>
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Place", name: c.name, address: { "@type": "PostalAddress", addressLocality: c.name, addressRegion: c.canton, addressCountry: "CH" }, url: `${site.url}/fr/geneve/${c.slug}` }} />
    </>
  );
}
