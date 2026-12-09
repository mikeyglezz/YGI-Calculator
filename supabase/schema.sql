-- Calculator: menu table and image bucket.
-- Run it once in the SQL Editor of the Supabase project.

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  price numeric(10, 2) not null check (price > 0),
  image text not null,
  created_at timestamptz not null default now()
);

-- Anyone can read the menu; nobody can write it from the browser (yet).
-- New projects do not grant the API roles access to new tables, so the grant
-- is needed as well as the policy: the grant opens the table, RLS filters it.
grant select on public.products to anon, authenticated;

alter table public.products enable row level security;

create policy "Anyone can read the products"
  on public.products for select
  to anon, authenticated
  using (true);

-- Public bucket for the product images: every file is readable by its URL,
-- so it needs no policy for reading.
insert into storage.buckets (id, name, public)
values ('products', 'products', true);
