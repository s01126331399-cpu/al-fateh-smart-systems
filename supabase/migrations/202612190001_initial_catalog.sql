-- Al-Fateh Smart Systems: supplier catalog foundation
-- Apply in Supabase SQL Editor or through Supabase CLI migrations.
-- Default selling markup: 40% over supplier purchase cost.
-- Supplier identities and purchase prices are private; only active product
-- catalogue fields are exposed to anonymous/ordinary customers.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'staff' check (role in ('admin','staff')),
  created_at timestamptz not null default now()
);

create or replace function public.is_catalog_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_name text,
  phone text,
  email text,
  notes text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  model text,
  category text not null default 'Other',
  brand text,
  description text,
  image_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.supplier_prices (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete restrict,
  product_id uuid not null references public.products(id) on delete cascade,
  purchase_price numeric(14,2) not null check (purchase_price >= 0),
  currency char(3) not null default 'EGP' check (currency in ('EGP','USD','EUR','SAR','AED')),
  valid_from date not null default current_date,
  valid_until date,
  source_file text,
  source_page integer,
  is_current boolean not null default true,
  created_at timestamptz not null default now(),
  check (valid_until is null or valid_until >= valid_from)
);

create index if not exists supplier_prices_product_idx on public.supplier_prices(product_id);
create index if not exists supplier_prices_supplier_idx on public.supplier_prices(supplier_id);
create index if not exists products_public_idx on public.products(is_published, category);

create table if not exists public.catalog_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

insert into public.catalog_settings(key, value)
values ('default_markup_percent', '40'::jsonb)
on conflict (key) do nothing;

alter table public.profiles enable row level security;
alter table public.suppliers enable row level security;
alter table public.products enable row level security;
alter table public.supplier_prices enable row level security;
alter table public.catalog_settings enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select to authenticated
using (user_id = auth.uid());

drop policy if exists "Admins manage profiles" on public.profiles;
create policy "Admins manage profiles"
on public.profiles for all to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

drop policy if exists "Admins manage suppliers" on public.suppliers;
create policy "Admins manage suppliers"
on public.suppliers for all to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

drop policy if exists "Public can view published products" on public.products;
create policy "Public can view published products"
on public.products for select to anon, authenticated
using (is_published = true);

drop policy if exists "Admins manage all products" on public.products;
create policy "Admins manage all products"
on public.products for all to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

drop policy if exists "Admins manage supplier prices" on public.supplier_prices;
create policy "Admins manage supplier prices"
on public.supplier_prices for all to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

drop policy if exists "Admins manage catalog settings" on public.catalog_settings;
create policy "Admins manage catalog settings"
on public.catalog_settings for all to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

grant select on public.products to anon, authenticated;
grant all on public.profiles, public.suppliers, public.supplier_prices, public.catalog_settings to authenticated;
grant all on public.products to authenticated;
