import { PageHero } from "@/components/PageHero";
import { PropertyCard } from "@/components/home/CollectionPreview";
import { properties } from "@/content/properties";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Collection : des lieux de vie choisis à Genève", description: "Des lieux de vie autour de Genève, chacun présenté par ce qu'il offre au quotidien : silence, lumière, nature, trajets et qualité du bâtiment.", path: "/fr/collection" });

export default function Page() {
  return (
    <>
      <PageHero chapter="06 Collection" title={<>Des lieux choisis <span className="accent">pour de bonnes raisons.</span></>} lead="Chaque lieu est présenté comme une étude de cas : ce qu'il offre, ce qu'il demande, et ce que nous en savons vraiment." crumbs={[{ name: "Collection", path: "/fr/collection" }]}>
        <p className="muted" style={{ maxWidth: "40rem" }}>Des exemples des lieux de vie que BATY recherche pour ses clients.</p>
      </PageHero>
      <section className="wrap coll" style={{ paddingBottom: "var(--section)" }}>
        <div className="coll-grid" style={{ marginTop: 0 }}>{properties.map((p, i) => <PropertyCard key={p.slug} p={p} i={i} />)}</div>
      </section>
    </>
  );
}
