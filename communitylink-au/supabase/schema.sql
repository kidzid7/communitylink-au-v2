-- CommunityLink AU – database schema
-- Run this first in Supabase → SQL Editor → New query → Run.
-- Then run seed.sql to load the example directory.


-- Towns, suburbs and communities
create table if not exists public.areas (
  key     text primary key,                 -- e.g. 'Port Augusta|Town centre'
  region  text not null,
  town    text not null,
  area    text not null,
  kind    text not null check (kind in ('city', 'town', 'remote')),
  lat     double precision not null,
  lon     double precision not null,
  sort    int not null default 0
);

-- Landmarks people use to say where they are (main shops, footy oval, community store …)
create table if not exists public.landmarks (
  id        text primary key,               -- e.g. 'Port Augusta|Town centre#0'
  area_key  text not null references public.areas(key) on delete cascade,
  name      text not null,
  lat       double precision not null,
  lon       double precision not null,
  sort      int not null default 0
);

-- Services
create table if not exists public.services (
  id          text primary key,
  area_key    text not null references public.areas(key) on delete cascade,
  cat         text not null check (cat in ('health', 'money', 'legal', 'family', 'food', 'jobs')),
  name        text not null,
  org         text,
  hours       jsonb not null,               -- "24"  or  [[1,2,3,4,5], "08:30", "17:00"]  (0 = Sunday)
  building    text,                         -- how to recognise it, e.g. 'low cream building with the flag'
  tags        text[] not null default '{}', -- e.g. {'Aboriginal community controlled','Female staff available'}
  phone       text,
  side        text not null default 'left' check (side in ('left', 'right')),
  lat         double precision not null,
  lon         double precision not null,
  updated_at  timestamptz not null default now()
);

-- Visiting (fly-in / drive-in) services
create table if not exists public.visits (
  id           text primary key,
  area_key     text not null references public.areas(key) on delete cascade,
  name         text not null,
  cat          text not null,
  visit_date   date not null,
  start_time   text,
  end_time     text,
  landmark_id  text references public.landmarks(id) on delete set null
);

-- Directions written and checked by community members (optional).
-- When a row exists for (service, landmark) the app uses it instead of working directions out.
-- steps: [{"k":"straight","t":"Walk past the store"}, {"k":"left","t":"Turn left at the oval"}, {"k":"arrive","t":"Clinic is on your right"}]
create table if not exists public.directions (
  id                bigint generated always as identity primary key,
  service_id        text not null references public.services(id) on delete cascade,
  from_landmark_id  text not null references public.landmarks(id) on delete cascade,
  steps             jsonb not null,
  checked_by        text,                   -- community organisation that checked it
  checked_at        date,
  unique (service_id, from_landmark_id)
);

-- "Report a change" from app users. No personal information is stored.
create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  service_id  text references public.services(id) on delete set null,
  what        text not null check (char_length(what) <= 100),
  note        text check (note is null or char_length(note) <= 300),
  created_at  timestamptz not null default now(),
  resolved    boolean not null default false
);

-- ---------- Row Level Security ----------
-- The public (anon key) can READ the directory but never change it.
-- The public can SEND a report but cannot read other people's reports.
-- Community data managers edit data through the Supabase dashboard (or an admin app with authenticated users).
alter table public.areas      enable row level security;
alter table public.landmarks  enable row level security;
alter table public.services   enable row level security;
alter table public.visits     enable row level security;
alter table public.directions enable row level security;
alter table public.reports    enable row level security;

drop policy if exists "Public read" on public.areas;
drop policy if exists "Public read" on public.landmarks;
drop policy if exists "Public read" on public.services;
drop policy if exists "Public read" on public.visits;
drop policy if exists "Public read" on public.directions;
drop policy if exists "Anyone can send a report" on public.reports;

create policy "Public read" on public.areas      for select to anon, authenticated using (true);
create policy "Public read" on public.landmarks  for select to anon, authenticated using (true);
create policy "Public read" on public.services   for select to anon, authenticated using (true);
create policy "Public read" on public.visits     for select to anon, authenticated using (true);
create policy "Public read" on public.directions for select to anon, authenticated using (true);
create policy "Anyone can send a report" on public.reports for insert to anon, authenticated with check (resolved = false);
