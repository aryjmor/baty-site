# Back office & leads

- Route `/admin` (separate root layout, noindex, no-store). Guard: `src/proxy.ts` — HTTP Basic, users from `ADMIN_USERS` (`email:sha256:role`), fail-closed (503) when unset.
- Roles: `admin` (everything, CSV export) and `advisor` (view, status, notes).
- Lead statuses: Nouveau, Qualifié, Contacté, Consultation planifiée, Mandat de recherche, Bien identifié, Acquisition réalisée, Clôturé.
- Each lead stores source, structured payload (Lifestyle answers, analysed address, property ref), and a human-readable summary for advisors; notes are timestamped with the staff e-mail.
- Storage: Supabase via PostgREST with the service-role key (server only). RLS enabled with no anon/authenticated policies → no public access. Dev-only JSON file in `.data/` (refused in production).
- Analytics never receive addresses, contact details or profiles — only event names and coarse props.

## Planned
Collections/journal/communes are code-managed in v0.1 (`src/content`). Next: a headless CMS with locale fields, Supabase Auth for staff, assignment, retention job (`retention_until`), CRM webhook.
