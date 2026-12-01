# Deployment

## Recommended: Vercel (Node runtime, region fra1 or zrh if available)
1. Import the repo, framework Next.js. Node ≥ 20.
2. Set environment variables from `.env.example` (server-only keys never prefixed `NEXT_PUBLIC_`).
3. Supabase: create a project (EU region), run `supabase/schema.sql`, set `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`.
4. Resend: verify the sending domain (SPF/DKIM), set `RESEND_API_KEY`, `LEAD_NOTIFICATION_TO/FROM`.
5. Back office: set `ADMIN_USERS` (`email:sha256:role`). HTTPS only.
6. Plausible: create the site, set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`. Custom events are named per the taxonomy in `src/lib/analytics/track.ts`.
7. Domain: `baty.ch` → `NEXT_PUBLIC_SITE_URL=https://baty.ch`. `/` redirects to `/fr`.

## Infomaniak (site Node.js)

BATY fonctionne sur un **Hébergement Web Infomaniak** (l'offre standard inclut 1 site Node.js). Le Starter gratuit livré avec un domaine ne suffit pas : il ne fait tourner que du statique.

1. Manager Infomaniak → Hébergement Web → **Ajouter** → projet avec technologies avancées → **Node.js**.
2. Choisir Node.js **20 ou plus récent**.
3. Déployer le code (Git ou SFTP), sans `node_modules`, `.next`, `.data`.
4. Commande de build : `npm ci && npm run build`
5. Commande de démarrage : `npm start` (écoute sur le port fourni par Infomaniak via `PORT`).
6. Renseigner les variables d'environnement de `.env.example` dans le tableau de bord du site : `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `LEAD_NOTIFICATION_TO`, `LEAD_NOTIFICATION_FROM`, `ADMIN_USERS` (et les autres variables du fichier).
7. Lier le domaine et activer le certificat SSL Let's Encrypt.
8. Vérifier : `/fr/analyse-adresse` (analyse réelle via api3.geo.admin.ch), formulaire de contact (une ligne dans Supabase + e-mail), `/admin` (mot de passe).

Notes
- Les requêtes sortantes vers `api3.geo.admin.ch` et `data.geo.admin.ch` doivent être autorisées (c'est le cas par défaut).
- Sur un Serveur Cloud Infomaniak, un site Node.js installé dans un hébergement Web ne bénéficie pas des ressources garanties du serveur (documentation Infomaniak).
- **Recevoir les demandes par e-mail, sans base de données** : créer une boîte mail Infomaniak (`hello@baty.ch`) et renseigner `SMTP_HOST=mail.infomaniak.com`, `SMTP_PORT=465`, `SMTP_USER`, `SMTP_PASS`, `LEAD_NOTIFICATION_TO` (adresse qui reçoit), `LEAD_NOTIFICATION_FROM` (= la boîte d'envoi). Chaque demande arrive par e-mail, « Répondre » écrit directement au visiteur. Le formulaire n'affiche un succès que si l'e-mail est réellement parti.
- **Supabase (facultatif)** : ajoute l'historique des demandes et le back-office `/admin`. Avec Supabase **et** l'e-mail, une panne de base de données n'empêche pas la réception par e-mail.

## Self-hosted
`npm ci && npm run build && npm start` behind a reverse proxy that sets `X-Forwarded-For` (used by rate limiting). Persist nothing locally: in production the file lead store is refused by design.

## Static preview
`bash scripts/build-preview.sh` builds a server-less export in `out/` (API routes and back office excluded). In that mode the address search falls back to a labelled demonstration and lead submission shows an honest error.

## Pre-launch checks
`npm run typecheck && npm run lint && npm test && npm run build`, then Lighthouse on `/fr`, `/fr/analyse-adresse`, `/fr/recherche-immobiliere` (mobile + desktop), and a real lead end-to-end.
