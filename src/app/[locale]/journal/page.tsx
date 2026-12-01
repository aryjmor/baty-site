import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { articles } from "@/content/journal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Journal : immobilier, données et qualité de vie", description: "Le journal BATY : comprendre le bruit, la lumière, le temps de trajet et les risques avant d'acheter un bien immobilier en Suisse.", path: "/fr/journal" });
const fmt = (d: string) => new Date(d).toLocaleDateString("fr-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  return (
    <>
      <PageHero chapter="10 Journal" title={<>Ce que les annonces <span className="accent">ne vous disent pas.</span></>} lead="Des articles pour comprendre un lieu avant de l'acheter." crumbs={[{ name: "Journal", path: "/fr/journal" }]} />
      <section className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="cards-2">
          {articles.map((a) => (
            <article key={a.slug} className="card">
              <Link href={`/fr/journal/${a.slug}`} className="pcard-link">
                <Img k={a.image} ratio="3 / 2" sizes="(min-width: 900px) 45vw, 92vw" />
                <p className="mono muted">{fmt(a.date)} · {a.readingMin} min de lecture</p>
                <h2 className="h3">{a.title}</h2>
                <p className="muted">{a.dek}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
