create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create extension if not exists pgcrypto; --Tạo random uuid
