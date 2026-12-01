import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Contact : parler à un conseiller BATY à Genève", description: "Écrivez à BATY pour un projet d'achat, l'analyse d'un bien ou une première prise de contact. Un conseiller vous répond personnellement.", path: "/fr/contact" });

export default function Page() {
  return (
    <>
      <PageHero chapter="09 Contact" title={<>Parlez-nous de la vie <span className="accent">que vous aimeriez mener.</span></>} crumbs={[{ name: "Contact", path: "/fr/contact" }]} />
      <section className="section env-limestone">
        <div className="wrap page-grid">
          <aside className="page-aside stack">
            <p className="mono muted">Autres points d&apos;entrée</p>
            <ul className="entry-list">
              <li><Link href={href("match")}><span className="entry-k">Je cherche où vivre</span><span className="entry-v">Lifestyle Match <span className="arrow">→</span></span></Link></li>
              <li><Link href={href("analysis")}><span className="entry-k">J&apos;ai identifié un bien</span><span className="entry-v">Analyser l&apos;adresse <span className="arrow">→</span></span></Link></li>
            </ul>
            <div className="annot" style={{ marginTop: "2rem" }}>{!site.legal.company.startsWith("[") && <span>{site.legal.company}</span>}<span>{site.legal.address}</span><a className="link" href={`mailto:${site.legal.email}`} style={{ textTransform: "none" }}>{site.legal.email}</a><span>{site.geo.label} · {site.geo.coords}</span></div>
          </aside>
          <LeadForm full source="contact" event="consultation_requested" submitLabel="Envoyer mon message" messageLabel="Votre message" />
        </div>
      </section>
    </>
  );
}
