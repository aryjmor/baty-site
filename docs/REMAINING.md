# Remaining production dependencies (prioritised)

## P0 — before public launch
1. **Commissioned photography** (≥ 2400 px): current images are AI concept visuals at ~500 px; the hero and conversion sections show softness on large screens. See `IMAGE_MANIFEST.md`.
2. **Legal identity**: company name, address, UID/IDE, contact e-mail (`src/lib/site.ts`); legal review of `/fr/confidentialite` and `/fr/mentions-legales` (nLPD, GDPR where applicable).
3. **Supabase + Resend + ADMIN_USERS** configured; one real lead tested end to end.
4. **Content review** (`CONTENT_REVIEW.md`): commune pages, journal articles, area hints in the Lifestyle profile, fee wording on Advisory.
5. **Scoring calibration** on real Geneva addresses (`METHODOLOGY.md`).
6. **Team**: `src/content/team.ts` contains SIX INVENTED PLACEHOLDER PEOPLE for layout only — replace with the real team (names, roles, bios, photos) before launch. The production build logs a warning while `TEAM_IS_PLACEHOLDER` is true.

## P1 — first month
7. EN and DE translations (professional), then add them to `publishedLocales` (`LOCALISATION.md`).
8. SITG Genève adapter; Overpass instance for parks/forests; commute routing via transport.opendata.ch with the user's destination.
9. Shared rate-limit store (Upstash/Postgres) when running multiple instances.
10. Real property mandates → collection entries with `status: "available"` (Residence/Offer JSON-LD, indexable, map).
11. Lighthouse/CrUX measurement on production; tune image priorities once HD photography is in.

## P2
12. CMS (Sanity or Payload) for collection, journal and communes; Supabase Auth for the back office (replace Basic Auth), lead assignment, CRM export (HubSpot/Pipedrive webhook).
13. Paid full analysis (BATY Intelligence) with PDF report using the Signature component.
14. Additional commune pages (Lancy, Veyrier, Chêne-Bougeries, Vandœuvres, Coppet, Nyon, Lausanne, Morges) — only with original content.
