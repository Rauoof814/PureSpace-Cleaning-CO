create extension if not exists "uuid-ossp";
create table if not exists customers (id uuid primary key default gen_random_uuid(), email text, phone text, name text, created_at timestamptz default now(), notes text);
create table if not exists leads (id uuid primary key default gen_random_uuid(), customer_id uuid references customers(id), source text, status text default 'new' check (status in ('new','contacted','qualified','quoted','won','lost')), payload jsonb, created_at timestamptz default now(), updated_at timestamptz default now());
create table if not exists bookings (id uuid primary key default gen_random_uuid(), lead_id uuid references leads(id), start_time timestamptz, end_time timestamptz, address text, crew jsonb, status text default 'hold' check (status in ('hold','confirmed','done','cancelled')), notes text, created_at timestamptz default now());
alter table customers enable row level security; alter table leads enable row level security; alter table bookings enable row level security;
-- No anon policies: only the server (service role, which bypasses RLS) reads or writes leads.
-- If an older version of this file was applied, run:
--   drop policy if exists "anon read customers" on customers;
--   drop policy if exists "anon insert customers" on customers;
--   drop policy if exists "anon read leads" on leads;
--   drop policy if exists "anon insert leads" on leads;
--   drop policy if exists "anon read bookings" on bookings;
--   drop policy if exists "anon insert bookings" on bookings;
