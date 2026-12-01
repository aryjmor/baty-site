-- BATY — lead storage (Supabase / PostgreSQL)
-- The public website never talks to this table directly: inserts and reads go through
-- server-side API routes using the service-role key. RLS denies everything to anon/authenticated.

create extension if not exists "pgcrypto";

create type lead_status as enum ('new','qualified','contacted','consultation','mandate','property_identified','acquired','closed');
create type lead_source as enum ('lifestyle_match','address_analysis','property_inquiry','contact','consultation');

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source lead_source not null,
  status lead_status not null default 'new',
  first_name text not null check (char_length(first_name) between 1 and 80),
  email text not null check (char_length(email) <= 160),
  phone text,
  message text,
  payload jsonb not null default '{}'::jsonb,
  summary text not null default '',
  notes jsonb not null default '[]'::jsonb,
  assigned_to text,
  retention_until date default (now() + interval '24 months')::date
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;
-- No policies for anon/authenticated = no access. The service role bypasses RLS.
revoke all on public.leads from anon, authenticated;

-- Optional staff access via Supabase Auth (future back-office upgrade):
-- create table public.staff (user_id uuid primary key references auth.users, role text check (role in ('admin','advisor')));
-- create policy "staff read" on public.leads for select using (exists (select 1 from public.staff s where s.user_id = auth.uid()));
-- create policy "staff update" on public.leads for update using (exists (select 1 from public.staff s where s.user_id = auth.uid()));

-- Retention: schedule (pg_cron) — delete leads past retention that are not under mandate.
-- select cron.schedule('baty-retention', '0 3 * * *', $$delete from public.leads where retention_until < now() and status in ('new','closed')$$);
