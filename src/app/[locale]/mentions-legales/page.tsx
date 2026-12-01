import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Mentions légales", description: "Informations légales concernant le site BATY, les sources de données et les visuels utilisés.", path: "/fr/mentions-legales" });

export default function Page() {
  return (
    <>
      <PageHero chapter="— Mentions légales" title="Mentions légales" crumbs={[{ name: "Mentions légales", path: "/fr/mentions-legales" }]}>
        <p className="notice">Informations société à compléter et texte à faire valider avant la mise en ligne.</p>
      </PageHero>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="longform">
          <h2>Éditeur</h2>
          <p>{site.legal.company}<br />{site.legal.address}<br />IDE : {site.legal.uid}<br /><a className="link" href={`mailto:${site.legal.email}`}>{site.legal.email}</a></p>
          <h2>Sources de données</h2>
          <p>Données géographiques : © swisstopo, OFEV, OFEN, OFS, ARE, OFT, via geo.admin.ch. Données OpenStreetMap © contributeurs OSM, licence ODbL (si activées). Les données publiques sont utilisées selon les conditions de leurs producteurs.</p>
          <h2>Visuels</h2>
          <p>Les visuels du site sont des images conceptuelles créées pour BATY. Elles sont illustratives et ne représentent ni des biens réels, ni des biens disponibles, ni des lieux documentés.</p>
          <h2>Responsabilité</h2>
          <p>Les analyses et contenus sont fournis à titre indicatif. BATY ne garantit ni le confort acoustique, ni la valeur d&apos;un bien, ni des effets sur la santé, ni un rendement financier.</p>
          <h2>Conception</h2>
          <p>Conception et développement : <a href="https://freshmilk.ch/" rel="noopener">Freshmilk</a>, Genève.</p>
        </div>
      </div>
    </>
  );
}
