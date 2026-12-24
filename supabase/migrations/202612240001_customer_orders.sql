-- Customer orders: public insert only; customer PII is admin-only.
create sequence if not exists public.order_number_seq;

create table if not exists public.orders (
  order_number text primary key,
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 7 and 24),
  area text not null check (char_length(trim(area)) between 2 and 160),
  address text not null check (char_length(trim(address)) between 3 and 500),
  payment_method text not null check (char_length(trim(payment_method)) between 2 and 100),
  notes text not null default '' check (char_length(notes) <= 1000),
  items jsonb not null check (
    jsonb_typeof(items) = 'array'
    and jsonb_array_length(items) between 1 and 50
  ),
  estimated_total numeric(14,2) not null default 0 check (estimated_total >= 0),
  status text not null default 'new'
    check (status in ('new','confirmed','preparing','shipped','completed','cancelled')),
  internal_note text not null default '' check (char_length(internal_note) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_phone_idx on public.orders(phone);

alter table public.orders enable row level security;

drop policy if exists "Public can submit orders" on public.orders;
create policy "Public can submit orders"
on public.orders for insert to anon, authenticated
with check (
  status = 'new'
  and internal_note = ''
);

drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders"
on public.orders for select to authenticated
using (public.is_catalog_admin());

drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders"
on public.orders for update to authenticated
using (public.is_catalog_admin())
with check (public.is_catalog_admin());

grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;

comment on table public.orders is
'Customer orders. Anonymous users may submit only; order contents and contact details are readable only by catalog admins.';
