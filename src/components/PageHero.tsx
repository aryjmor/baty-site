import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

export function PageHero({ chapter, title, lead, crumbs, children }: { chapter: string; title: React.ReactNode; lead?: React.ReactNode; crumbs: Crumb[]; children?: React.ReactNode }) {
  const all = [{ name: "Accueil", path: "/fr" }, ...crumbs];
  return (
    <header className="wrap page-top page-hero" data-chapter={chapter.replace(" ", " · ")} data-tone="light">
      <nav aria-label="Fil d'Ariane">
        <ol className="breadcrumbs">
          {all.map((c, i) => <li key={c.path}>{i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}
        </ol>
      </nav>
      <p className="chapter" data-reveal=""><b>{chapter.split(" ")[0]}</b><span className="ch-dot">·</span>{chapter.split(" ").slice(1).join(" ")}</p>
      <h1 className="page-title" data-reveal="">{title}</h1>
      {lead && <div className="lead muted" style={{ maxWidth: "42rem" }} data-reveal="">{lead}</div>}
      {children}
      <JsonLd data={breadcrumbJsonLd(all)} />
    </header>
  );
}
