import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/JsonLd";
import { articles } from "@/content/journal";
import { images } from "@/content/images";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.title, description: a.dek, path: `/fr/journal/${a.slug}`, image: images[a.image].src }) : {};
}
const fmt = (d: string) => new Date(d).toLocaleDateString("fr-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article>
      <PageHero chapter="10 Journal" title={a.title} lead={a.dek} crumbs={[{ name: "Journal", path: "/fr/journal" }, { name: a.title, path: `/fr/journal/${a.slug}` }]}>
        <p className="mono muted">Rédaction BATY · {fmt(a.date)} · {a.readingMin} min</p>
      </PageHero>
      <div className="wrap page-grid" style={{ paddingBottom: "var(--section)" }}>
        <aside className="page-aside stack">
          <Img k={a.image} sizes="(min-width: 1100px) 28vw, 92vw" caption />
          <p className="mono muted">À lire aussi</p>
          {a.related.map((r) => <Link key={r.href} className="link" href={r.href}>{r.label} →</Link>)}
        </aside>
        <div className="longform">
          {a.body.map((b, i) => "h" in b ? <h2 key={i}>{b.h}</h2> : "p" in b ? <p key={i}>{b.p}</p> : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>)}
          <h2>Sources</h2>
          <ul>{a.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>)}</ul>
        </div>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.dek, datePublished: a.date, dateModified: a.date, inLanguage: "fr-CH", author: { "@type": "Organization", name: "BATY" }, publisher: { "@id": site.url + "/#organization" }, image: site.url + images[a.image].src, mainEntityOfPage: `${site.url}/fr/journal/${a.slug}` }} />
    </article>
  );
}
