import { AddressAnalyzer } from "../AddressAnalyzer";

export function TryBaty() {
  return (
    <section id="analyse" className="section dark try" data-chapter="03 / 10 · Essayer BATY" data-tone="dark" aria-labelledby="try-title">
      <div className="wrap try-grid">
        <div className="try-intro">
          <p className="chapter" data-reveal=""><b>03</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>Essayer BATY</p>
          <h2 id="try-title" className="h2" data-reveal="">Que révèle <span className="accent">votre adresse</span> ?</h2>
          <p className="lead muted" data-reveal="">Une adresse suffit. En quelques secondes, BATY lit les données publiques fédérales et vous montre ce que l&apos;annonce ne dit pas : le bruit la nuit, la lumière, la nature à pied, la desserte, le bâtiment.</p>
          <ol className="try-steps" data-reveal="">
            <li><span className="mono">01</span>Vous saisissez une adresse</li>
            <li><span className="mono">02</span>Nous croisons cinq sources officielles</li>
            <li><span className="mono">03</span>Vous recevez un Profil BATY, sans inscription</li>
          </ol>
          <ul className="try-sources mono muted" data-reveal="">
            <li><span className="tick" />swisstopo — adresses, altitude, hydrographie</li>
            <li><span className="tick" />OFEV — sonBASE, bruit routier et ferroviaire</li>
            <li><span className="tick" />OFEN — potentiel solaire des façades</li>
            <li><span className="tick" />ARE / OFT — desserte en transports publics</li>
            <li><span className="tick" />OFS — registre des bâtiments (RegBL)</li>
          </ul>
          <p className="small muted" data-reveal="">Sans inscription. L&apos;adresse saisie n&apos;est ni conservée ni transmise à des outils de mesure d&apos;audience.</p>
        </div>
        <div className="try-tool" data-reveal="">
          <AddressAnalyzer compact />
        </div>
      </div>
    </section>
  );
}
