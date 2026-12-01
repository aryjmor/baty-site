import Link from "next/link";
import { properties, STATUS_LABEL } from "@/content/properties";
import { href } from "@/i18n/config";
import { Img } from "../Img";
import { Signature } from "../Signature";

export function PropertyCard({ p, i, sizes }: { p: (typeof properties)[number]; i: number; sizes?: string }) {
  return (
    <article className={`pcard pcard-${i}`} data-reveal="" style={{ ["--d" as string]: `${(i % 2) * 0.1}s` }}>
      <Link href={href("collection", "fr", p.slug)} className="pcard-link">
        <Img k={p.hero} sizes={sizes ?? "(min-width: 1100px) 40vw, 92vw"} ratio={i % 3 === 0 ? "4 / 5" : "1 / 1"} />
        <div className="pcard-meta">
          <div className="between">
            <span className="mono muted">{p.ref}</span>
            <span className="badge-illus">{STATUS_LABEL[p.status]}</span>
          </div>
          <h3 className="h3">{p.name}</h3>
          <p className="small muted">{p.area} · {p.kind}</p>
          <p className="mono muted">{p.facts.slice(0, 3).map((f) => f.value).join(" · ")} · {p.price ?? "Prix sur demande"}</p>
          <div className="pcard-sig"><Signature values={p.scores} labels={false} title={`Profil BATY — ${p.name}`} /><ul className="small">{p.highlights.slice(0, 2).map((h) => <li key={h}>— {h}</li>)}</ul></div>
        </div>
      </Link>
    </article>
  );
}

/** Editorial entry: large asymmetric photograph, lifestyle promise, the reason BATY looks at it. */
function Entry({ p, i }: { p: (typeof properties)[number]; i: number }) {
  return (
    <article className={`centry${i % 2 ? " is-flip" : ""}`}>
      <Link href={href("collection", "fr", p.slug)} className="centry-img" aria-label={p.name}>
        <Img k={p.hero} sizes="(min-width: 1000px) 58vw, 100vw" ratio={i % 2 ? "4 / 5" : "5 / 4"} />
      </Link>
      <div className="centry-text">
        <p className="mono centry-ref">{p.ref.replace("PROFIL", "COLLECTION")}</p>
        <h3 className="centry-name">{p.name}</h3>
        <p className="centry-promise accent">{p.promise}</p>
        <div className="centry-why">
          <p className="mono muted">Pourquoi BATY s&apos;y intéresse</p>
          <p>{p.why}</p>
        </div>
        <div className="centry-foot">
          <Signature values={p.scores} labels={false} title={`Profil BATY — ${p.name}`} />
          <p className="mono muted">{p.kind} · {p.area}</p>
        </div>
        <Link href={href("collection", "fr", p.slug)} className="link link-arrow">Lire le profil →</Link>
      </div>
    </article>
  );
}

export function CollectionPreview() {
  return (
    <section className="section env-paper coll2" data-chapter="06 / 10 · La collection" data-tone="light" aria-labelledby="coll-title">
      <div className="wrap">
        <div className="coll2-head">
          <p className="chapter" data-reveal=""><b>06</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>La collection BATY</p>
          <h2 id="coll-title" className="h2" data-reveal="">Des lieux de vie choisis <span className="accent">pour de bonnes raisons.</span></h2>
          <p className="muted" data-reveal="">Quelques lieux, chacun expliqué par la vie qu&apos;il permet. Des exemples des lieux de vie que BATY recherche pour ses clients.</p>
        </div>
        <div className="coll2-list">
          {properties.map((p, i) => <Entry key={p.slug} p={p} i={i} />)}
        </div>
        <div className="coll2-foot">
          <p className="h3">Votre futur lieu de vie n&apos;est peut-être pas encore sur le marché.</p>
          <div className="row">
            <Link href={href("match")} className="btn">Trouver mon lieu de vie <span className="arrow">→</span></Link>
            <Link href={href("collection")} className="btn btn-ghost">Voir la collection</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
