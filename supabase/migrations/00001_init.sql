-- =====================================================================
--  گل قشنگ (Goleghashang) — schema, RLS & functions
--  Target: self-hosted Supabase (PostgreSQL 15+)
-- =====================================================================

create extension if not exists pgcrypto;

-- GoTrue (Auth) migrations expect to own the auth schema functions.
-- The image bootstraps them as postgres; hand ownership to supabase_auth_admin.
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as fn
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'auth'
  loop
    execute format('alter function %s owner to supabase_auth_admin', f.fn);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  image_path text,
  parent_id uuid references public.categories(id) on delete set null,
  "group" text not null default 'flowers' check ("group" in ('flowers', 'occasions', 'products')),
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  short_description text,
  price bigint not null check (price >= 0),
  sale_price bigint,
  stock_quantity int not null default 0,
  is_available boolean not null default true,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  best_seller_override boolean,               -- null = automatic from real order data
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  display_order int not null default 0
);

create table if not exists public.product_categories (
  product_id uuid not null references public.products(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  primary key (product_id, category_id)
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  color text,
  type text not null default 'manual' check (type in ('automatic', 'manual')),
  display_order int not null default 0
);

create table if not exists public.product_tags (
  product_id uuid not null references public.products(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (product_id, tag_id)
);

create table if not exists public.product_options (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  title text not null,
  option_type text not null default 'select' check (option_type in ('select', 'radio', 'checkbox')),
  options jsonb not null default '[]'::jsonb,
  required boolean not null default false
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) on delete set null,
  order_number text not null unique,
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled')),
  subtotal bigint not null default 0,
  delivery_fee bigint not null default 0,
  total bigint not null default 0,
  customer_name text not null,
  customer_phone text not null,
  delivery_date date,
  delivery_time text,
  recipient_name text,
  recipient_phone text,
  delivery_address text not null,
  gift_message text,
  notes text,
  internal_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_title text not null,
  product_image text,
  quantity int not null check (quantity > 0),
  unit_price bigint not null,
  selected_options jsonb not null default '{}'::jsonb
);

create table if not exists public.store_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  image_path text,
  category text,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------

create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_published on public.products(is_published);
create index if not exists idx_products_featured on public.products(is_featured);
create index if not exists idx_product_categories_category on public.product_categories(category_id);
create index if not exists idx_product_images_product on public.product_images(product_id);
create index if not exists idx_order_items_product on public.order_items(product_id);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created on public.orders(created_at desc);
create index if not exists idx_blog_posts_published on public.blog_posts(is_published);

-- ---------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'customer')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------

create or replace function public.generate_order_number()
returns text
language plpgsql
as $$
declare
  n text;
begin
  n := 'GQ-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));
  return n;
end $$;

-- Real best-seller counts from actual completed orders (security definer).
create or replace function public.get_best_seller_counts()
returns table(product_id uuid, total_qty bigint)
language sql
stable
security definer
set search_path = public
as $$
  select oi.product_id, sum(oi.quantity)::bigint
  from public.order_items oi
  join public.orders o on o.id = oi.order_id
  where o.status in ('paid', 'preparing', 'shipped', 'delivered')
    and oi.product_id is not null
  group by oi.product_id
$$;

grant execute on function public.get_best_seller_counts() to anon, authenticated;

-- Atomic, validated order creation used by the public checkout flow.
create or replace function public.create_order(
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_delivery_date date,
  p_delivery_time text,
  p_recipient_name text,
  p_recipient_phone text,
  p_gift_message text,
  p_notes text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer uuid;
  v_order uuid;
  v_subtotal bigint := 0;
  v_fee bigint;
  v_free_threshold bigint;
  item record;
  v_unit bigint;
  v_title text;
  v_image text;
  v_available boolean;
begin
  if length(trim(p_customer_name)) < 2 then
    raise exception 'INVALID_NAME';
  end if;
  if length(regexp_replace(trim(p_customer_phone), '\D', '', 'g')) < 7 then
    raise exception 'INVALID_PHONE';
  end if;
  if length(trim(p_delivery_address)) < 5 then
    raise exception 'INVALID_ADDRESS';
  end if;
  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'EMPTY_CART';
  end if;

  select coalesce((select value::bigint from public.store_settings where key = 'delivery_fee'), 120000) into v_fee;
  select coalesce((select value::bigint from public.store_settings where key = 'free_delivery_threshold'), 3000000) into v_free_threshold;

  insert into public.customers (name, phone)
  values (trim(p_customer_name), trim(p_customer_phone))
  on conflict (phone) do update set name = excluded.name
  returning id into v_customer;

  v_order := gen_random_uuid();

  -- Create the order row first so order_items satisfy the foreign key.
  insert into public.orders (
    id, customer_id, order_number, status, subtotal, delivery_fee, total,
    customer_name, customer_phone, delivery_date, delivery_time,
    recipient_name, recipient_phone, delivery_address, gift_message, notes
  ) values (
    v_order, v_customer, public.generate_order_number(), 'pending_payment',
    0, v_fee, 0,
    trim(p_customer_name), trim(p_customer_phone), p_delivery_date, p_delivery_time,
    nullif(trim(p_recipient_name), ''), nullif(trim(p_recipient_phone), ''),
    trim(p_delivery_address), nullif(trim(p_gift_message), ''), nullif(trim(p_notes), '')
  );

  for item in
    select * from jsonb_to_recordset(p_items) as x(product_id uuid, quantity int, options jsonb)
  loop
    if item.quantity is null or item.quantity < 1 or item.quantity > 99 then
      raise exception 'BAD_QUANTITY';
    end if;

    -- Prices and availability always come from the DB — never from the client.
    select p.title,
           case when p.sale_price > 0 and p.sale_price < p.price then p.sale_price else p.price end,
           (select pi.storage_path from public.product_images pi
             where pi.product_id = p.id order by pi.display_order asc limit 1),
           (p.is_available and p.is_published and p.stock_quantity > 0)
    into v_title, v_unit, v_image, v_available
    from public.products p
    where p.id = item.product_id;

    if v_title is null then
      raise exception 'PRODUCT_NOT_FOUND';
    end if;
    if not v_available then
      raise exception 'PRODUCT_UNAVAILABLE';
    end if;

    insert into public.order_items (order_id, product_id, product_title, product_image, quantity, unit_price, selected_options)
    values (v_order, item.product_id, v_title, v_image, item.quantity, v_unit, coalesce(item.options, '{}'::jsonb));

    v_subtotal := v_subtotal + (v_unit * item.quantity);
  end loop;

  if v_subtotal >= v_free_threshold then
    v_fee := 0;
  end if;

  update public.orders
  set subtotal = v_subtotal,
      delivery_fee = v_fee,
      total = v_subtotal + v_fee
  where id = v_order;

  return v_order;
end $$;

grant execute on function public.create_order(text, text, text, date, text, text, text, text, text, jsonb) to anon, authenticated;

-- ---------------------------------------------------------------------
-- Privileges (RLS remains the real gate)
-- ---------------------------------------------------------------------

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------

-- Is the current user an admin? (security definer avoids RLS recursion)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_categories enable row level security;
alter table public.tags enable row level security;
alter table public.product_tags enable row level security;
alter table public.product_options enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.store_settings enable row level security;
alter table public.blog_posts enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;

-- profiles
drop policy if exists "profiles_read_own" on public.profiles;
create policy "profiles_read_own" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
drop policy if exists "profiles_admin_all" on public.profiles;
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin());

-- categories: public read, admin write
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories
  for select using (true);
drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_write" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

-- products: public sees published only
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (is_published = true);
drop policy if exists "products_admin_all" on public.products;
create policy "products_admin_all" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

-- product_images
drop policy if exists "product_images_public_read" on public.product_images;
create policy "product_images_public_read" on public.product_images
  for select using (
    exists (select 1 from public.products p where p.id = product_id and p.is_published = true)
  );
drop policy if exists "product_images_admin_all" on public.product_images;
create policy "product_images_admin_all" on public.product_images
  for all using (public.is_admin()) with check (public.is_admin());

-- product_categories
drop policy if exists "product_categories_public_read" on public.product_categories;
create policy "product_categories_public_read" on public.product_categories
  for select using (true);
drop policy if exists "product_categories_admin_all" on public.product_categories;
create policy "product_categories_admin_all" on public.product_categories
  for all using (public.is_admin()) with check (public.is_admin());

-- tags
drop policy if exists "tags_public_read" on public.tags;
create policy "tags_public_read" on public.tags
  for select using (true);
drop policy if exists "tags_admin_all" on public.tags;
create policy "tags_admin_all" on public.tags
  for all using (public.is_admin()) with check (public.is_admin());

-- product_tags
drop policy if exists "product_tags_public_read" on public.product_tags;
create policy "product_tags_public_read" on public.product_tags
  for select using (true);
drop policy if exists "product_tags_admin_all" on public.product_tags;
create policy "product_tags_admin_all" on public.product_tags
  for all using (public.is_admin()) with check (public.is_admin());

-- product_options
drop policy if exists "product_options_public_read" on public.product_options;
create policy "product_options_public_read" on public.product_options
  for select using (
    exists (select 1 from public.products p where p.id = product_id and p.is_published = true)
  );
drop policy if exists "product_options_admin_all" on public.product_options;
create policy "product_options_admin_all" on public.product_options
  for all using (public.is_admin()) with check (public.is_admin());

-- customers
drop policy if exists "customers_admin_read" on public.customers;
create policy "customers_admin_read" on public.customers
  for select using (public.is_admin());
drop policy if exists "customers_admin_write" on public.customers;
create policy "customers_admin_write" on public.customers
  for all using (public.is_admin()) with check (public.is_admin());

-- orders
drop policy if exists "orders_admin_read" on public.orders;
create policy "orders_admin_read" on public.orders
  for select using (public.is_admin());
drop policy if exists "orders_admin_write" on public.orders;
create policy "orders_admin_write" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

-- order_items
drop policy if exists "order_items_admin_read" on public.order_items;
create policy "order_items_admin_read" on public.order_items
  for select using (public.is_admin());

-- store_settings
drop policy if exists "store_settings_public_read" on public.store_settings;
create policy "store_settings_public_read" on public.store_settings
  for select using (true);
drop policy if exists "store_settings_admin_write" on public.store_settings;
create policy "store_settings_admin_write" on public.store_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- blog_posts
drop policy if exists "blog_posts_public_read" on public.blog_posts;
create policy "blog_posts_public_read" on public.blog_posts
  for select using (is_published = true);
drop policy if exists "blog_posts_admin_all" on public.blog_posts;
create policy "blog_posts_admin_all" on public.blog_posts
  for all using (public.is_admin()) with check (public.is_admin());

-- newsletter_subscribers (writes happen via service-role route handler)
drop policy if exists "newsletter_admin_read" on public.newsletter_subscribers;
create policy "newsletter_admin_read" on public.newsletter_subscribers
  for select using (public.is_admin());

-- contact_messages (writes happen via service-role route handler)
drop policy if exists "contact_messages_admin_read" on public.contact_messages;
create policy "contact_messages_admin_read" on public.contact_messages
  for select using (public.is_admin());
drop policy if exists "contact_messages_admin_write" on public.contact_messages;
create policy "contact_messages_admin_write" on public.contact_messages
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- Storage: public "media" bucket
-- ---------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');
