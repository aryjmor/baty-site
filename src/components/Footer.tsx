import { Wordmark } from "./Wordmark";
import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { href } from "@/i18n/config";
import { site } from "@/lib/site";
import { Signature } from "./Signature";

export function Footer() {
  return (
    <footer className="site-footer dark" role="contentinfo">
      <div className="wrap">
        <div className="footer-cols">
          <div className="stack" style={{ ["--stack" as string]: "1.25rem", maxWidth: "26rem" }}>
            <p className="lead">L’immobilier, à la mesure de votre vie.</p>
            <p className="footer-intro">Conseil immobilier indépendant côté acquéreur et intelligence résidentielle, depuis Genève et la Suisse romande.</p>
            <Link href={href("match")} className="btn">Trouver mon lieu de vie <span className="arrow">→</span></Link>
          </div>
          <div><h2>Services</h2><ul>{footerNav.services.map((l) => <li key={l.href}><Link className="flink" href={l.href}>{l.label}</Link></li>)}</ul></div>
          <div><h2>Explorer</h2><ul>{footerNav.explore.map((l) => <li key={l.href}><Link className="flink" href={l.href}>{l.label}</Link></li>)}</ul></div>
          <div><h2>BATY</h2><ul>{footerNav.company.map((l) => <li key={l.href}><Link className="flink" href={l.href}>{l.label}</Link></li>)}</ul></div>
        </div>
        <div className="between" style={{ marginTop: "4rem", alignItems: "end" }}>
          <p className="footer-word" aria-hidden="true"><Wordmark /></p>
          <Signature values={{ silence: 78, light: 66, nature: 88, time: 58, comfort: 72 }} labels="names" title="Profil BATY" />
        </div>
        <div className="footer-bottom mono muted">
          <span>{site.legal.address} · <a className="link" href={`mailto:${site.legal.email}`} style={{ textTransform: "none" }}>{site.legal.email}</a></span>
          <span>Langue : FR <span style={{ opacity: 0.5 }}>· EN · DE en préparation</span></span>
          <span>© {new Date().getFullYear()} BATY</span>
          <a className="link" href="https://freshmilk.ch/" rel="noopener">Création site web Freshmilk</a>
        </div>
      </div>
    </footer>
  );
}
