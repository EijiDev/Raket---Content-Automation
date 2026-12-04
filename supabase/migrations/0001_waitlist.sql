-- Raket waitlist. Paste this into Supabase > SQL Editor > Run.
-- Stores only what we need: email, optional role, and proof of consent.

create table if not exists public.waitlist (
  id              bigint generated always as identity primary key,
  email           text not null unique check (char_length(email) <= 254 and email = lower(email)),
  role            text check (role in ('seller', 'creator', 'business')),
  consent_version text not null,
  created_at      timestamptz not null default now()
);

-- Lock the table: with RLS on and no policies, the public keys can do nothing.
-- Only our server, using the secret key, can add or read rows.
alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;
grant select, insert, delete on public.waitlist to service_role;
