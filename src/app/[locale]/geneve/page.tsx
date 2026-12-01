import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Geography } from "@/components/home/Geography";
import { communes } from "@/content/communes";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Où vivre autour de Genève ? Communes à découvrir", description: "Cologny, Versoix, Carouge et le bassin genevois : comparez les environnements de vie selon le lac, la nature, les transports et le calme.", path: "/fr/geneve" });

export default function Page() {
  const pub = communes.filter((c) => c.published);
  return (
    <>
      <PageHero chapter="05 Vivre autour de Genève" title={<>Choisir un bien commence par <span className="accent">choisir un environnement.</span></>} lead="Les communes du bassin genevois offrent des quotidiens très différents. Nos pages locales rassemblent ce qui compte pour y vivre : environnement, mobilité, nature, habitat et points d'attention." crumbs={[{ name: "Genève", path: "/fr/geneve" }]} />
      <Geography />
      <section className="section">
        <div className="wrap">
          <p className="chapter"><b>A</b><span className="ch-dot">·</span>Pages locales publiées</p>
          <div className="cards-2 cards-3" style={{ marginTop: "2rem" }}>
            {pub.map((c) => <Link key={c.slug} href={href("geneva", "fr", c.slug)} className="card"><p className="mono muted">Canton de {c.canton === "GE" ? "Genève" : "Vaud"}</p><h2 className="h3">{c.name}</h2><p className="muted">{c.tagline}</p><span className="link" style={{ justifySelf: "start" }}>Lire →</span></Link>)}
          </div>
          <p className="notice" style={{ marginTop: "2rem" }}>D&apos;autres communes — Lancy, Veyrier, Chêne-Bougeries, Vandœuvres, Coppet, Nyon, Lausanne — seront publiées lorsque leur contenu aura été rédigé et vérifié. Nous ne publions pas de pages génériques.</p>
        </div>
      </section>
    </>
  );
}
