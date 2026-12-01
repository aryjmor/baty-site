import Link from "next/link";
import { PageHero } from "./PageHero";
import { JsonLd } from "./JsonLd";
import { Img } from "./Img";
import type { ImageKey } from "@/content/images";
import { site } from "@/lib/site";

type Block = { title: string; text: string };
type Props = {
  chapter: string; title: React.ReactNode; lead: string; path: string; crumb: string;
  serviceName: string; serviceDesc: string; image: ImageKey;
  intro: string[]; blocks: Block[]; status?: string;
  cta: { label: string; href: string }; secondary?: { label: string; href: string };
};

export function ServicePage(p: Props) {
  return (
    <>
      <PageHero chapter={p.chapter} title={p.title} lead={p.lead} crumbs={[{ name: p.crumb, path: p.path }]}>
        {p.status && <p className="badge-illus" style={{ justifySelf: "start" }}>{p.status}</p>}
      </PageHero>
      <section className="section env-limestone">
        <div className="wrap page-grid">
          <Img k={p.image} className="page-aside" sizes="(min-width: 1100px) 30vw, 92vw" caption />
          <div className="stack" style={{ ["--stack" as string]: "3rem" }}>
            <div className="prose lead stack">{p.intro.map((t) => <p key={t}>{t}</p>)}</div>
            <div className="cards-2">{p.blocks.map((b, i) => <div key={b.title} className="card" data-reveal="" style={{ ["--d" as string]: `${(i % 2) * 0.08}s` }}><p className="mono muted">0{i + 1}</p><h2 className="h3">{b.title}</h2><p className="muted">{b.text}</p></div>)}</div>
            <div className="row"><Link href={p.cta.href} className="btn">{p.cta.label} <span className="arrow">→</span></Link>{p.secondary && <Link href={p.secondary.href} className="btn btn-ghost">{p.secondary.label}</Link>}</div>
          </div>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.serviceName, description: p.serviceDesc, provider: { "@id": site.url + "/#organization" }, areaServed: "Genève, Suisse romande", url: site.url + p.path }} />
    </>
  );
}
