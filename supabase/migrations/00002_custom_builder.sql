-- =====================================================================
--  Custom flower builder ("گل اختصاصی خودت را بساز")
--
--  • custom_arrangements — vase types (bouquet / box) with a base price
--  • custom_flowers      — the picker catalog with per-stem prices
--  • create_custom_order — public, validated order creation that prices
--                          the design from the DB (never from the client)
-- =====================================================================

create table if not exists public.custom_arrangements (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  kind text not null check (kind in ('bouquet', 'box')),
  description text,
  base_price bigint not null default 0 check (base_price >= 0),
  max_stems int not null default 25 check (max_stems between 1 and 100),
  image_path text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.custom_flowers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  price_per_stem bigint not null default 0 check (price_per_stem >= 0),
  color_hex text,
  image_path text,
  max_stems int not null default 15 check (max_stems between 1 and 100),
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_custom_arrangements_active on public.custom_arrangements(is_active, display_order);
create index if not exists idx_custom_flowers_active on public.custom_flowers(is_active, display_order);

-- ---------------------------------------------------------------------
-- Starter catalog (idempotent — safe to re-run)
-- ---------------------------------------------------------------------

insert into public.custom_arrangements
  (id, slug, title, kind, description, base_price, max_stems, image_path, display_order, is_active)
values
  ('a0000000-0000-4000-8000-000000000001', 'custom-bouquet', 'دسته‌گل دست‌ساز', 'bouquet',
   'دسته‌گلی که با کاغذ کرافت و روبان ساتن بسته‌بندی می‌شود؛ سبک و خوش‌دست برای هدیه‌های روزمره.',
   350000, 25, '/images/products/roses-red-03.jpg', 1, true),
  ('a0000000-0000-4000-8000-000000000002', 'custom-box', 'باکس گل لوکس', 'box',
   'گل‌ها روی اسفنج مرطوب در باکس مخملی چیده می‌شوند؛ ماندگارتر و مناسب هدیه‌های رسمی.',
   480000, 30, '/images/products/hero-roses-pink.jpg', 2, true)
on conflict (id) do nothing;

insert into public.custom_flowers
  (id, slug, title, description, price_per_stem, color_hex, image_path, max_stems, display_order, is_active)
values
  ('f0000000-0000-4000-8000-000000000001', 'rose-red', 'رز هلندی قرمز',
   'رز مخملی و درشت، نماد عشق.', 85000, '#B3202F', '/images/products/roses-red-03.jpg', 20, 1, true),
  ('f0000000-0000-4000-8000-000000000002', 'rose-pink', 'رز صورتی',
   'رز پاستلی با عطر ملایم.', 78000, '#D895A7', '/images/products/roses-pink-01.jpg', 20, 2, true),
  ('f0000000-0000-4000-8000-000000000003', 'tulip', 'لاله هلندی',
   'لاله رنگارنگ، پیام‌آور بهار.', 65000, '#D96676', '/images/products/tulips-01.jpg', 15, 3, true),
  ('f0000000-0000-4000-8000-000000000004', 'carnation', 'میخک صورتی',
   'گلی پرگل و مقاوم برای حجم‌دهی.', 42000, '#E3A0AD', '/images/products/carnations-pink-01.jpg', 20, 4, true),
  ('f0000000-0000-4000-8000-000000000005', 'hydrangea', 'هورتانسیا',
   'گل‌های گرد و درشت با ابهت.', 165000, '#A9BCD3', '/images/products/hydrangea-01.jpg', 8, 5, true),
  ('f0000000-0000-4000-8000-000000000006', 'peony', 'پئونی',
   'گلبرگ‌های پُر و لطیف، عاشقانه‌ترین انتخاب.', 190000, '#E8B4C0', '/images/products/peony-01.jpg', 8, 6, true),
  ('f0000000-0000-4000-8000-000000000007', 'orchid', 'ارکیده سفید',
   'ظرافت و وقار برای هدیه‌های خاص.', 210000, '#F2ECE2', '/images/products/orchid-white-01.jpg', 6, 7, true),
  ('f0000000-0000-4000-8000-000000000008', 'lilac', 'یاس بنفش',
   'شاخه‌های معطر با رنگ بنفش.', 55000, '#9B7FB5', '/images/products/lilacs-01.jpg', 15, 8, true)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- Public order creation for custom designs
-- ---------------------------------------------------------------------

create or replace function public.create_custom_order(
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_delivery_date date,
  p_delivery_time text,
  p_recipient_name text,
  p_recipient_phone text,
  p_gift_message text,
  p_description text,
  p_arrangement_id uuid,
  p_flowers jsonb,
  p_style text,
  p_palette text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer uuid;
  v_order uuid;
  v_fee bigint;
  v_free_threshold bigint;
  v_kind text;
  v_arrangement text;
  v_image text;
  v_max_stems int;
  v_unit bigint;
  v_stems int := 0;
  v_summary jsonb := '{}'::jsonb;
  item record;
  v_flower_title text;
  v_flower_price bigint;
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
  if p_flowers is null or jsonb_array_length(p_flowers) = 0 then
    raise exception 'EMPTY_DESIGN';
  end if;

  select title, kind, base_price, image_path, max_stems
  into v_arrangement, v_kind, v_unit, v_image, v_max_stems
  from public.custom_arrangements
  where id = p_arrangement_id and is_active = true;

  if v_arrangement is null then
    raise exception 'ARRANGEMENT_NOT_FOUND';
  end if;

  for item in
    select * from jsonb_to_recordset(p_flowers) as x(flower_id uuid, quantity int)
  loop
    if item.quantity is null or item.quantity < 1 or item.quantity > 100 then
      raise exception 'BAD_QUANTITY';
    end if;

    -- Names and prices always come from the DB — never from the client.
    select title, price_per_stem
    into v_flower_title, v_flower_price
    from public.custom_flowers
    where id = item.flower_id and is_active = true;

    if v_flower_title is null then
      raise exception 'FLOWER_NOT_FOUND';
    end if;

    v_stems := v_stems + item.quantity;
    v_unit := v_unit + (v_flower_price * item.quantity);
    v_summary := v_summary || jsonb_build_object(
      v_flower_title,
      translate(item.quantity::text, '0123456789', '۰۱۲۳۴۵۶۷۸۹') || ' شاخه'
    );
  end loop;

  if v_stems > v_max_stems then
    raise exception 'TOO_MANY_STEMS';
  end if;

  v_summary := jsonb_build_object('سفارشی', 'بله')
    || jsonb_build_object('نوع', case v_kind when 'box' then 'باکس گل' else 'دسته‌گل' end)
    || jsonb_build_object('تعداد شاخه', translate(v_stems::text, '0123456789', '۰۱۲۳۴۵۶۷۸۹') || ' شاخه')
    || jsonb_build_object('طرح', coalesce(nullif(left(trim(coalesce(p_style, '')), 60), ''), 'سلیقه طراح'))
    || jsonb_build_object('رنگ‌بندی', coalesce(nullif(left(trim(coalesce(p_palette, '')), 60), ''), 'ترکیبی'))
    || v_summary;

  select coalesce((select value::bigint from public.store_settings where key = 'delivery_fee'), 120000) into v_fee;
  select coalesce((select value::bigint from public.store_settings where key = 'free_delivery_threshold'), 3000000) into v_free_threshold;

  if v_unit >= v_free_threshold then
    v_fee := 0;
  end if;

  insert into public.customers (name, phone)
  values (trim(p_customer_name), trim(p_customer_phone))
  on conflict (phone) do update set name = excluded.name
  returning id into v_customer;

  v_order := gen_random_uuid();

  insert into public.orders (
    id, customer_id, order_number, status, subtotal, delivery_fee, total,
    customer_name, customer_phone, delivery_date, delivery_time,
    recipient_name, recipient_phone, delivery_address, gift_message, notes
  ) values (
    v_order, v_customer, public.generate_order_number(), 'pending_payment',
    v_unit, v_fee, v_unit + v_fee,
    trim(p_customer_name), trim(p_customer_phone), p_delivery_date, p_delivery_time,
    nullif(trim(p_recipient_name), ''), nullif(trim(p_recipient_phone), ''),
    trim(p_delivery_address), nullif(trim(p_gift_message), ''),
    nullif(left(trim(coalesce(p_description, '')), 1000), '')
  );

  insert into public.order_items (
    order_id, product_id, product_title, product_image,
    quantity, unit_price, selected_options
  ) values (
    v_order, null,
    (case v_kind when 'box' then 'باکس گل سفارشی — ' else 'دسته‌گل سفارشی — ' end) || v_arrangement,
    v_image, 1, v_unit, v_summary
  );

  return v_order;
end $$;

grant execute on function public.create_custom_order(text, text, text, date, text, text, text, text, text, uuid, jsonb, text, text) to anon, authenticated;

-- ---------------------------------------------------------------------
-- Privileges + Row Level Security
-- ---------------------------------------------------------------------

grant select, insert, update, delete on public.custom_arrangements to anon, authenticated;
grant select, insert, update, delete on public.custom_flowers to anon, authenticated;

alter table public.custom_arrangements enable row level security;
alter table public.custom_flowers enable row level security;

drop policy if exists "custom_arrangements_public_read" on public.custom_arrangements;
create policy "custom_arrangements_public_read" on public.custom_arrangements
  for select using (is_active = true);
drop policy if exists "custom_arrangements_admin_all" on public.custom_arrangements;
create policy "custom_arrangements_admin_all" on public.custom_arrangements
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "custom_flowers_public_read" on public.custom_flowers;
create policy "custom_flowers_public_read" on public.custom_flowers
  for select using (is_active = true);
drop policy if exists "custom_flowers_admin_all" on public.custom_flowers;
create policy "custom_flowers_admin_all" on public.custom_flowers
  for all using (public.is_admin()) with check (public.is_admin());
