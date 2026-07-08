-- aedifactor leads table
-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  name text,
  email text,
  phone text,
  city text,
  business_type text,
  business_stage text,
  selected_needs text[],
  budget_range text,
  timeline text,
  message text,
  estimated_package text,
  estimated_price_range text,
  source text default 'website'
);

-- Row Level Security: allow anonymous visitors to INSERT leads only.
-- Nobody can read, update, or delete leads through the anon key.
alter table public.leads enable row level security;

create policy "Allow anonymous lead submission"
  on public.leads
  for insert
  to anon
  with check (true);

-- (Optional) allow authenticated dashboard users to read leads later:
-- create policy "Allow authenticated read"
--   on public.leads
--   for select
--   to authenticated
--   using (true);
