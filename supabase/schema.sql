-- Run this in Supabase: SQL Editor > New query.
-- These policies allow browser inserts only. For a public production website,
-- add rate limiting / CAPTCHA or send these writes through a Supabase Edge Function.

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  items jsonb not null,
  subtotal numeric(10,2) not null check (subtotal >= 0),
  discount jsonb,
  total numeric(10,2) not null check (total >= 0),
  status text not null default 'new' check (status in ('new', 'confirmed', 'fulfilled', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  player_name text not null default 'Anonymous',
  score integer not null check (score >= 0),
  accuracy integer not null check (accuracy between 0 and 100),
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.contact_messages enable row level security;
alter table public.game_scores enable row level security;

drop policy if exists "public can submit orders" on public.orders;
create policy "public can submit orders" on public.orders for insert to anon with check (true);
drop policy if exists "public can submit contact messages" on public.contact_messages;
create policy "public can submit contact messages" on public.contact_messages for insert to anon with check (true);
drop policy if exists "public can submit game scores" on public.game_scores;
create policy "public can submit game scores" on public.game_scores for insert to anon with check (true);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists game_scores_score_idx on public.game_scores (score desc);
