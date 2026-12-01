import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Nos services : recherche et conseil immobilier à Genève",
  description: "Trois façons de travailler avec BATY à Genève : analyse d'adresse gratuite, analyse approfondie avant l'offre, recherche immobilière sur mandat côté acheteur.",
  path: "/fr/services",
});

const QUESTIONS = ["Vous cherchez un bien ?", "Vous avez déjà trouvé une adresse ?", "Vous souhaitez un avis indépendant ?"];

const FAQ = [
  { q: "Pour qui BATY travaille-t-il ?", a: "Uniquement pour l'acquéreur. BATY ne vend pas de biens et ne représente aucun vendeur." },
  { q: "Comment BATY est-il rémunéré ?", a: "L'analyse d'adresse en ligne est gratuite. L'analyse approfondie fait l'objet d'un tarif fixe, et la recherche sur mandat d'honoraires convenus par écrit : dans les deux cas, avant tout engagement." },
  { q: "Où intervenez-vous ?", a: "À Genève et en Suisse romande, notamment sur la côte vaudoise. L'analyse d'adresse en ligne fonctionne pour toute adresse suisse." },
  { q: "Les scores sont-ils des mesures ?", a: "Non. Le Profil BATY en ligne est une lecture préliminaire fondée sur des données publiques modélisées. Ce qui doit être mesuré sur place l'est lors d'une analyse approfondie, et toujours présenté comme tel." },
];

export default function Page() {
  return (
    <>
      <PageHero
        chapter="02 Nos services"
        title={<>Nos services.</>}
        crumbs={[{ name: "Nos services", path: "/fr/services" }]}
      >
        <ul className="svc-q" data-reveal="">{QUESTIONS.map((q) => <li key={q}>{q}</li>)}</ul>
      </PageHero>

      <section className="section-tight" aria-label="Trois façons de travailler avec BATY">
        <div className="wrap">
          <ol className="svc-grid">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className={`svc${s.dark ? " dark" : ""}`} data-reveal="" style={{ ["--d" as string]: `${i * 0.08}s` }}>
                <p className="mono svc-k"><span>0{i + 1}</span> {s.label}</p>
                <h2 className="svc-h">{s.situation}</h2>
                <p className="svc-p">{s.promise}</p>
                <div className="svc-list">
                  <p className="mono muted">Ce que vous recevez</p>
                  <ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
                <div className="svc-list svc-limits">
                  <p className="mono muted">À savoir</p>
                  <ul>{s.limits.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
                <div className="svc-foot">
                  <p className="svc-price">{s.price}</p>
                  <p className="small muted">{s.priceNote}</p>
                  <Link href={href(s.cta.route)} className={s.dark ? "btn" : "btn btn-ghost"}>{s.cta.label} <span className="arrow">→</span></Link>
                  {s.id === "expertise" && <Link href={href("sampleReport")} className="link small">Voir un exemple de rapport (illustratif)</Link>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section env-limestone" aria-labelledby="svc-pos">
        <div className="wrap svc-pos">
          <h2 id="svc-pos" className="h2">Les portails immobiliers vous donnent les annonces. <span className="accent">Nous faisons la recherche pour vous.</span></h2>
          <dl className="svc-faq">
            {FAQ.map((f) => <div key={f.q}><dt className="h3">{f.q}</dt><dd className="muted">{f.a}</dd></div>)}
          </dl>
          <div className="row">
            <Link href={href("match")} className="btn">Démarrer ma recherche <span className="arrow">→</span></Link>
            <Link href={href("contact")} className="btn btn-ghost">Prendre rendez-vous</Link>
          </div>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": services.map((s) => ({
          "@type": "Service",
          name: `BATY ${s.label}`,
          description: s.promise,
          provider: { "@id": site.url + "/#organization" },
          areaServed: [{ "@type": "City", name: "Genève" }, { "@type": "AdministrativeArea", name: "Canton de Vaud" }],
          url: `${site.url}/fr/services#${s.id}`,
          ...(s.price === "Gratuit" ? { offers: { "@type": "Offer", price: "0", priceCurrency: "CHF" } } : {}),
        })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
