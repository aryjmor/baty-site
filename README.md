# BATY — Real estate, designed around life.

Site et produit BATY (intelligence résidentielle & conseil immobilier côté acquéreur, Genève).
Direction créative **Quiet Intelligence**. Next.js 16 (App Router) · TypeScript strict · CSS sur mesure · GSAP · Zod.

## Démarrer

```bash
npm install
cp .env.example .env.local   # tout est optionnel en développement
npm run dev                  # http://localhost:3000/fr
```

| Commande | Rôle |
|---|---|
| `npm run build` / `npm start` | Build et serveur de production |
| `npm run typecheck` · `npm run lint` · `npm test` | Contrôles (TS strict, ESLint, tests du moteur de score) |
| `BATY_EXPORT=1 npx next build` | Aperçu statique sans serveur (voir `scripts/build-preview.sh`) |

## Ce qui est livré

- **Homepage en 10 chapitres** (`src/components/home`) : arrivée, manifeste, cinq dimensions, essai d'analyse, calculateur de temps, géographie, collection, journée, méthode, conversion.
- **Signature Profil BATY** (`src/components/Signature.tsx`) : cinq lignes (Silence, Lumière, Nature, Temps, Confort) reliées par un contour — réutilisable (pages, rapports, réseaux sociaux, app). Une donnée manquante s'affiche en pointillé.
- **Analyse d'adresse** (`/fr/analyse-adresse`) branchée sur les API publiques suisses (geo.admin.ch, wms.geo.admin.ch) — voir `docs/DATA_SOURCES.md`. Mode démonstration explicitement étiqueté si les fournisseurs sont désactivés ou injoignables.
- **Moteur Living Score / Lifestyle Match** (`src/lib/scoring`) : normalisation, pondération, données manquantes, confiance, estimé/vérifié. Méthode publiée sur `/fr/methode`.
- **Lifestyle Match** en 7 étapes (`/fr/recherche-immobiliere`), profil déterministe, reprise automatique (stockage local), envoi du lead.
- **Leads** : API `/api/leads` (Zod, honeypot, limitation de débit), stockage Supabase (`supabase/schema.sql`, RLS), notification Resend. Aucune confirmation n'est affichée si l'enregistrement échoue.
- **Back-office** `/admin` (Basic Auth + rôles admin/advisor, `src/proxy.ts`) : liste filtrable, fiche, statut, notes, export CSV (admin).
- **Pages** FR : concept, intelligence, advisory, collection + fiches, méthode, à propos, contact, journal + 2 articles, Genève + 3 communes, confidentialité, mentions légales, 404. Sitemap, robots, hreflang, JSON-LD.

## Documentation

`docs/` : `DATA_SOURCES.md`, `METHODOLOGY.md`, `DESIGN_SYSTEM.md`, `LOCALISATION.md`, `BACK_OFFICE.md`, `DEPLOYMENT.md`, `CONTENT_REVIEW.md`, `IMAGE_MANIFEST.md`, `REMAINING.md` (dépendances de production prioritaires).

Crédit : Création site web [Freshmilk](https://freshmilk.ch/).
