create extension if not exists "pgcrypto";

create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text,
  latitude numeric(9, 6) not null,
  longitude numeric(9, 6) not null,
  trees_target integer default 0,
  waste_target_kg integer default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.trees (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.cities(id) on delete cascade,
  species text not null,
  planted_at date not null,
  latitude numeric(9, 6) not null,
  longitude numeric(9, 6) not null,
  status text not null check (status in ('planned', 'planted', 'monitored')),
  sponsor_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.cleanups (
  id uuid primary key default gen_random_uuid(),
  city_id uuid not null references public.cities(id) on delete cascade,
  title text not null,
  waste_collected_kg integer not null default 0,
  cleanup_date date not null,
  created_at timestamptz not null default now()
);

alter table public.cities enable row level security;
alter table public.trees enable row level security;
alter table public.cleanups enable row level security;

drop policy if exists "public read cities" on public.cities;
create policy "public read cities"
on public.cities
for select
to anon, authenticated
using (true);

drop policy if exists "public read trees" on public.trees;
create policy "public read trees"
on public.trees
for select
to anon, authenticated
using (true);

drop policy if exists "public read cleanups" on public.cleanups;
create policy "public read cleanups"
on public.cleanups
for select
to anon, authenticated
using (true);

drop policy if exists "authenticated insert cities" on public.cities;
create policy "authenticated insert cities"
on public.cities
for insert
to authenticated
with check (true);

drop policy if exists "authenticated insert trees" on public.trees;
create policy "authenticated insert trees"
on public.trees
for insert
to authenticated
with check (true);

drop policy if exists "authenticated insert cleanups" on public.cleanups;
create policy "authenticated insert cleanups"
on public.cleanups
for insert
to authenticated
with check (true);
