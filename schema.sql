


SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;


COMMENT ON SCHEMA "public" IS 'standard public schema';



CREATE EXTENSION IF NOT EXISTS "pg_stat_statements" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";






CREATE EXTENSION IF NOT EXISTS "supabase_vault" WITH SCHEMA "vault";






CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";






CREATE OR REPLACE FUNCTION "public"."create_custom_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_description" "text", "p_arrangement_id" "uuid", "p_flowers" "jsonb", "p_style" "text", "p_palette" "text") RETURNS "uuid"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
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


ALTER FUNCTION "public"."create_custom_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_description" "text", "p_arrangement_id" "uuid", "p_flowers" "jsonb", "p_style" "text", "p_palette" "text") OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."create_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_notes" "text", "p_items" "jsonb") RETURNS "uuid"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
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


ALTER FUNCTION "public"."create_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_notes" "text", "p_items" "jsonb") OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."generate_order_number"() RETURNS "text"
    LANGUAGE "plpgsql"
    AS $$
declare
  n text;
begin
  n := 'GQ-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 5));
  return n;
end $$;


ALTER FUNCTION "public"."generate_order_number"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."get_best_seller_counts"() RETURNS TABLE("product_id" "uuid", "total_qty" bigint)
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
  select oi.product_id, sum(oi.quantity)::bigint
  from public.order_items oi
  join public.orders o on o.id = oi.order_id
  where o.status in ('paid', 'preparing', 'shipped', 'delivered')
    and oi.product_id is not null
  group by oi.product_id
$$;


ALTER FUNCTION "public"."get_best_seller_counts"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."handle_new_user"() RETURNS "trigger"
    LANGUAGE "plpgsql" SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'customer')
  on conflict (id) do nothing;
  return new;
end $$;


ALTER FUNCTION "public"."handle_new_user"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."is_admin"() RETURNS boolean
    LANGUAGE "sql" STABLE SECURITY DEFINER
    SET "search_path" TO 'public'
    AS $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;


ALTER FUNCTION "public"."is_admin"() OWNER TO "postgres";


CREATE OR REPLACE FUNCTION "public"."set_updated_at"() RETURNS "trigger"
    LANGUAGE "plpgsql"
    AS $$
begin
  new.updated_at = now();
  return new;
end $$;


ALTER FUNCTION "public"."set_updated_at"() OWNER TO "postgres";

SET default_tablespace = '';

SET default_table_access_method = "heap";


CREATE TABLE IF NOT EXISTS "public"."blog_posts" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "title" "text" NOT NULL,
    "slug" "text" NOT NULL,
    "excerpt" "text",
    "content" "text",
    "image_path" "text",
    "category" "text",
    "is_published" boolean DEFAULT false NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);


ALTER TABLE "public"."blog_posts" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."categories" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "title" "text" NOT NULL,
    "slug" "text" NOT NULL,
    "description" "text",
    "image_path" "text",
    "parent_id" "uuid",
    "group" "text" DEFAULT 'flowers'::"text" NOT NULL,
    "display_order" integer DEFAULT 0 NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "categories_group_check" CHECK (("group" = ANY (ARRAY['flowers'::"text", 'occasions'::"text", 'products'::"text"])))
);


ALTER TABLE "public"."categories" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."contact_messages" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "phone" "text" NOT NULL,
    "subject" "text" NOT NULL,
    "message" "text" NOT NULL,
    "is_read" boolean DEFAULT false NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);


ALTER TABLE "public"."contact_messages" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."custom_arrangements" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "slug" "text" NOT NULL,
    "title" "text" NOT NULL,
    "kind" "text" NOT NULL,
    "description" "text",
    "base_price" bigint DEFAULT 0 NOT NULL,
    "max_stems" integer DEFAULT 25 NOT NULL,
    "image_path" "text",
    "display_order" integer DEFAULT 0 NOT NULL,
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "custom_arrangements_base_price_check" CHECK (("base_price" >= 0)),
    CONSTRAINT "custom_arrangements_kind_check" CHECK (("kind" = ANY (ARRAY['bouquet'::"text", 'box'::"text"]))),
    CONSTRAINT "custom_arrangements_max_stems_check" CHECK ((("max_stems" >= 1) AND ("max_stems" <= 100)))
);


ALTER TABLE "public"."custom_arrangements" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."custom_flowers" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "slug" "text" NOT NULL,
    "title" "text" NOT NULL,
    "description" "text",
    "price_per_stem" bigint DEFAULT 0 NOT NULL,
    "color_hex" "text",
    "image_path" "text",
    "max_stems" integer DEFAULT 15 NOT NULL,
    "display_order" integer DEFAULT 0 NOT NULL,
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "custom_flowers_max_stems_check" CHECK ((("max_stems" >= 1) AND ("max_stems" <= 100))),
    CONSTRAINT "custom_flowers_price_per_stem_check" CHECK (("price_per_stem" >= 0))
);


ALTER TABLE "public"."custom_flowers" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."customers" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "name" "text" NOT NULL,
    "phone" "text" NOT NULL,
    "email" "text",
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);


ALTER TABLE "public"."customers" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."newsletter_subscribers" (
    "email" "text" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL
);


ALTER TABLE "public"."newsletter_subscribers" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."order_items" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "order_id" "uuid" NOT NULL,
    "product_id" "uuid",
    "product_title" "text" NOT NULL,
    "product_image" "text",
    "quantity" integer NOT NULL,
    "unit_price" bigint NOT NULL,
    "selected_options" "jsonb" DEFAULT '{}'::"jsonb" NOT NULL,
    CONSTRAINT "order_items_quantity_check" CHECK (("quantity" > 0))
);


ALTER TABLE "public"."order_items" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."orders" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "customer_id" "uuid",
    "order_number" "text" NOT NULL,
    "status" "text" DEFAULT 'pending_payment'::"text" NOT NULL,
    "subtotal" bigint DEFAULT 0 NOT NULL,
    "delivery_fee" bigint DEFAULT 0 NOT NULL,
    "total" bigint DEFAULT 0 NOT NULL,
    "customer_name" "text" NOT NULL,
    "customer_phone" "text" NOT NULL,
    "delivery_date" "date",
    "delivery_time" "text",
    "recipient_name" "text",
    "recipient_phone" "text",
    "delivery_address" "text" NOT NULL,
    "gift_message" "text",
    "notes" "text",
    "internal_notes" "text",
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "orders_status_check" CHECK (("status" = ANY (ARRAY['pending_payment'::"text", 'paid'::"text", 'preparing'::"text", 'shipped'::"text", 'delivered'::"text", 'cancelled'::"text"])))
);


ALTER TABLE "public"."orders" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."product_categories" (
    "product_id" "uuid" NOT NULL,
    "category_id" "uuid" NOT NULL
);


ALTER TABLE "public"."product_categories" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."product_images" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "product_id" "uuid" NOT NULL,
    "storage_path" "text" NOT NULL,
    "alt_text" "text",
    "display_order" integer DEFAULT 0 NOT NULL
);


ALTER TABLE "public"."product_images" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."product_options" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "product_id" "uuid" NOT NULL,
    "title" "text" NOT NULL,
    "option_type" "text" DEFAULT 'select'::"text" NOT NULL,
    "options" "jsonb" DEFAULT '[]'::"jsonb" NOT NULL,
    "required" boolean DEFAULT false NOT NULL,
    CONSTRAINT "product_options_option_type_check" CHECK (("option_type" = ANY (ARRAY['select'::"text", 'radio'::"text", 'checkbox'::"text"])))
);


ALTER TABLE "public"."product_options" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."product_tags" (
    "product_id" "uuid" NOT NULL,
    "tag_id" "uuid" NOT NULL
);


ALTER TABLE "public"."product_tags" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."products" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "title" "text" NOT NULL,
    "slug" "text" NOT NULL,
    "description" "text",
    "short_description" "text",
    "price" bigint NOT NULL,
    "sale_price" bigint,
    "stock_quantity" integer DEFAULT 0 NOT NULL,
    "is_available" boolean DEFAULT true NOT NULL,
    "is_featured" boolean DEFAULT false NOT NULL,
    "is_published" boolean DEFAULT false NOT NULL,
    "best_seller_override" boolean,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "products_price_check" CHECK (("price" >= 0))
);


ALTER TABLE "public"."products" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."profiles" (
    "id" "uuid" NOT NULL,
    "email" "text",
    "full_name" "text" DEFAULT ''::"text" NOT NULL,
    "role" "text" DEFAULT 'customer'::"text" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    CONSTRAINT "profiles_role_check" CHECK (("role" = ANY (ARRAY['customer'::"text", 'admin'::"text"])))
);


ALTER TABLE "public"."profiles" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."store_settings" (
    "key" "text" NOT NULL,
    "value" "text" NOT NULL,
    "updated_at" timestamp with time zone DEFAULT "now"() NOT NULL
);


ALTER TABLE "public"."store_settings" OWNER TO "postgres";


CREATE TABLE IF NOT EXISTS "public"."tags" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "title" "text" NOT NULL,
    "slug" "text" NOT NULL,
    "color" "text",
    "type" "text" DEFAULT 'manual'::"text" NOT NULL,
    "display_order" integer DEFAULT 0 NOT NULL,
    CONSTRAINT "tags_type_check" CHECK (("type" = ANY (ARRAY['automatic'::"text", 'manual'::"text"])))
);


ALTER TABLE "public"."tags" OWNER TO "postgres";


ALTER TABLE ONLY "public"."blog_posts"
    ADD CONSTRAINT "blog_posts_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."blog_posts"
    ADD CONSTRAINT "blog_posts_slug_key" UNIQUE ("slug");



ALTER TABLE ONLY "public"."categories"
    ADD CONSTRAINT "categories_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."categories"
    ADD CONSTRAINT "categories_slug_key" UNIQUE ("slug");



ALTER TABLE ONLY "public"."contact_messages"
    ADD CONSTRAINT "contact_messages_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."custom_arrangements"
    ADD CONSTRAINT "custom_arrangements_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."custom_arrangements"
    ADD CONSTRAINT "custom_arrangements_slug_key" UNIQUE ("slug");



ALTER TABLE ONLY "public"."custom_flowers"
    ADD CONSTRAINT "custom_flowers_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."custom_flowers"
    ADD CONSTRAINT "custom_flowers_slug_key" UNIQUE ("slug");



ALTER TABLE ONLY "public"."customers"
    ADD CONSTRAINT "customers_phone_key" UNIQUE ("phone");



ALTER TABLE ONLY "public"."customers"
    ADD CONSTRAINT "customers_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."newsletter_subscribers"
    ADD CONSTRAINT "newsletter_subscribers_pkey" PRIMARY KEY ("email");



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."orders"
    ADD CONSTRAINT "orders_order_number_key" UNIQUE ("order_number");



ALTER TABLE ONLY "public"."orders"
    ADD CONSTRAINT "orders_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."product_categories"
    ADD CONSTRAINT "product_categories_pkey" PRIMARY KEY ("product_id", "category_id");



ALTER TABLE ONLY "public"."product_images"
    ADD CONSTRAINT "product_images_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."product_options"
    ADD CONSTRAINT "product_options_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."product_tags"
    ADD CONSTRAINT "product_tags_pkey" PRIMARY KEY ("product_id", "tag_id");



ALTER TABLE ONLY "public"."products"
    ADD CONSTRAINT "products_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."products"
    ADD CONSTRAINT "products_slug_key" UNIQUE ("slug");



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."store_settings"
    ADD CONSTRAINT "store_settings_pkey" PRIMARY KEY ("key");



ALTER TABLE ONLY "public"."tags"
    ADD CONSTRAINT "tags_pkey" PRIMARY KEY ("id");



ALTER TABLE ONLY "public"."tags"
    ADD CONSTRAINT "tags_slug_key" UNIQUE ("slug");



CREATE INDEX "idx_blog_posts_published" ON "public"."blog_posts" USING "btree" ("is_published");



CREATE INDEX "idx_custom_arrangements_active" ON "public"."custom_arrangements" USING "btree" ("is_active", "display_order");



CREATE INDEX "idx_custom_flowers_active" ON "public"."custom_flowers" USING "btree" ("is_active", "display_order");



CREATE INDEX "idx_order_items_product" ON "public"."order_items" USING "btree" ("product_id");



CREATE INDEX "idx_orders_created" ON "public"."orders" USING "btree" ("created_at" DESC);



CREATE INDEX "idx_orders_status" ON "public"."orders" USING "btree" ("status");



CREATE INDEX "idx_product_categories_category" ON "public"."product_categories" USING "btree" ("category_id");



CREATE INDEX "idx_product_images_product" ON "public"."product_images" USING "btree" ("product_id");



CREATE INDEX "idx_products_featured" ON "public"."products" USING "btree" ("is_featured");



CREATE INDEX "idx_products_published" ON "public"."products" USING "btree" ("is_published");



CREATE INDEX "idx_products_slug" ON "public"."products" USING "btree" ("slug");



CREATE OR REPLACE TRIGGER "products_set_updated_at" BEFORE UPDATE ON "public"."products" FOR EACH ROW EXECUTE FUNCTION "public"."set_updated_at"();



ALTER TABLE ONLY "public"."categories"
    ADD CONSTRAINT "categories_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."order_items"
    ADD CONSTRAINT "order_items_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."orders"
    ADD CONSTRAINT "orders_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE SET NULL;



ALTER TABLE ONLY "public"."product_categories"
    ADD CONSTRAINT "product_categories_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."product_categories"
    ADD CONSTRAINT "product_categories_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."product_images"
    ADD CONSTRAINT "product_images_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."product_options"
    ADD CONSTRAINT "product_options_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."product_tags"
    ADD CONSTRAINT "product_tags_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."product_tags"
    ADD CONSTRAINT "product_tags_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE CASCADE;



ALTER TABLE ONLY "public"."profiles"
    ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;



ALTER TABLE "public"."blog_posts" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "blog_posts_admin_all" ON "public"."blog_posts" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "blog_posts_public_read" ON "public"."blog_posts" FOR SELECT USING (("is_published" = true));



ALTER TABLE "public"."categories" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "categories_admin_write" ON "public"."categories" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "categories_public_read" ON "public"."categories" FOR SELECT USING (true);



ALTER TABLE "public"."contact_messages" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "contact_messages_admin_read" ON "public"."contact_messages" FOR SELECT USING ("public"."is_admin"());



CREATE POLICY "contact_messages_admin_write" ON "public"."contact_messages" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



ALTER TABLE "public"."custom_arrangements" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "custom_arrangements_admin_all" ON "public"."custom_arrangements" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "custom_arrangements_public_read" ON "public"."custom_arrangements" FOR SELECT USING (("is_active" = true));



ALTER TABLE "public"."custom_flowers" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "custom_flowers_admin_all" ON "public"."custom_flowers" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "custom_flowers_public_read" ON "public"."custom_flowers" FOR SELECT USING (("is_active" = true));



ALTER TABLE "public"."customers" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "customers_admin_read" ON "public"."customers" FOR SELECT USING ("public"."is_admin"());



CREATE POLICY "customers_admin_write" ON "public"."customers" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "newsletter_admin_read" ON "public"."newsletter_subscribers" FOR SELECT USING ("public"."is_admin"());



ALTER TABLE "public"."newsletter_subscribers" ENABLE ROW LEVEL SECURITY;


ALTER TABLE "public"."order_items" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "order_items_admin_read" ON "public"."order_items" FOR SELECT USING ("public"."is_admin"());



ALTER TABLE "public"."orders" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "orders_admin_read" ON "public"."orders" FOR SELECT USING ("public"."is_admin"());



CREATE POLICY "orders_admin_write" ON "public"."orders" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



ALTER TABLE "public"."product_categories" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "product_categories_admin_all" ON "public"."product_categories" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "product_categories_public_read" ON "public"."product_categories" FOR SELECT USING (true);



ALTER TABLE "public"."product_images" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "product_images_admin_all" ON "public"."product_images" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "product_images_public_read" ON "public"."product_images" FOR SELECT USING ((EXISTS ( SELECT 1
   FROM "public"."products" "p"
  WHERE (("p"."id" = "product_images"."product_id") AND ("p"."is_published" = true)))));



ALTER TABLE "public"."product_options" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "product_options_admin_all" ON "public"."product_options" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "product_options_public_read" ON "public"."product_options" FOR SELECT USING ((EXISTS ( SELECT 1
   FROM "public"."products" "p"
  WHERE (("p"."id" = "product_options"."product_id") AND ("p"."is_published" = true)))));



ALTER TABLE "public"."product_tags" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "product_tags_admin_all" ON "public"."product_tags" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "product_tags_public_read" ON "public"."product_tags" FOR SELECT USING (true);



ALTER TABLE "public"."products" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "products_admin_all" ON "public"."products" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "products_public_read" ON "public"."products" FOR SELECT USING (("is_published" = true));



ALTER TABLE "public"."profiles" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "profiles_admin_all" ON "public"."profiles" USING ("public"."is_admin"());



CREATE POLICY "profiles_read_own" ON "public"."profiles" FOR SELECT USING ((("auth"."uid"() = "id") OR "public"."is_admin"()));



CREATE POLICY "profiles_update_own" ON "public"."profiles" FOR UPDATE USING (("auth"."uid"() = "id"));



ALTER TABLE "public"."store_settings" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "store_settings_admin_write" ON "public"."store_settings" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "store_settings_public_read" ON "public"."store_settings" FOR SELECT USING (true);



ALTER TABLE "public"."tags" ENABLE ROW LEVEL SECURITY;


CREATE POLICY "tags_admin_all" ON "public"."tags" USING ("public"."is_admin"()) WITH CHECK ("public"."is_admin"());



CREATE POLICY "tags_public_read" ON "public"."tags" FOR SELECT USING (true);





ALTER PUBLICATION "supabase_realtime" OWNER TO "postgres";


GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";






















































































































































GRANT ALL ON FUNCTION "public"."create_custom_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_description" "text", "p_arrangement_id" "uuid", "p_flowers" "jsonb", "p_style" "text", "p_palette" "text") TO "anon";
GRANT ALL ON FUNCTION "public"."create_custom_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_description" "text", "p_arrangement_id" "uuid", "p_flowers" "jsonb", "p_style" "text", "p_palette" "text") TO "authenticated";
GRANT ALL ON FUNCTION "public"."create_custom_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_description" "text", "p_arrangement_id" "uuid", "p_flowers" "jsonb", "p_style" "text", "p_palette" "text") TO "service_role";



GRANT ALL ON FUNCTION "public"."create_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_notes" "text", "p_items" "jsonb") TO "anon";
GRANT ALL ON FUNCTION "public"."create_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_notes" "text", "p_items" "jsonb") TO "authenticated";
GRANT ALL ON FUNCTION "public"."create_order"("p_customer_name" "text", "p_customer_phone" "text", "p_delivery_address" "text", "p_delivery_date" "date", "p_delivery_time" "text", "p_recipient_name" "text", "p_recipient_phone" "text", "p_gift_message" "text", "p_notes" "text", "p_items" "jsonb") TO "service_role";



GRANT ALL ON FUNCTION "public"."generate_order_number"() TO "anon";
GRANT ALL ON FUNCTION "public"."generate_order_number"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."generate_order_number"() TO "service_role";



GRANT ALL ON FUNCTION "public"."get_best_seller_counts"() TO "anon";
GRANT ALL ON FUNCTION "public"."get_best_seller_counts"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."get_best_seller_counts"() TO "service_role";



GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "anon";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."handle_new_user"() TO "service_role";



GRANT ALL ON FUNCTION "public"."is_admin"() TO "anon";
GRANT ALL ON FUNCTION "public"."is_admin"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."is_admin"() TO "service_role";



GRANT ALL ON FUNCTION "public"."set_updated_at"() TO "anon";
GRANT ALL ON FUNCTION "public"."set_updated_at"() TO "authenticated";
GRANT ALL ON FUNCTION "public"."set_updated_at"() TO "service_role";


















GRANT ALL ON TABLE "public"."blog_posts" TO "anon";
GRANT ALL ON TABLE "public"."blog_posts" TO "authenticated";
GRANT ALL ON TABLE "public"."blog_posts" TO "service_role";



GRANT ALL ON TABLE "public"."categories" TO "anon";
GRANT ALL ON TABLE "public"."categories" TO "authenticated";
GRANT ALL ON TABLE "public"."categories" TO "service_role";



GRANT ALL ON TABLE "public"."contact_messages" TO "anon";
GRANT ALL ON TABLE "public"."contact_messages" TO "authenticated";
GRANT ALL ON TABLE "public"."contact_messages" TO "service_role";



GRANT ALL ON TABLE "public"."custom_arrangements" TO "anon";
GRANT ALL ON TABLE "public"."custom_arrangements" TO "authenticated";
GRANT ALL ON TABLE "public"."custom_arrangements" TO "service_role";



GRANT ALL ON TABLE "public"."custom_flowers" TO "anon";
GRANT ALL ON TABLE "public"."custom_flowers" TO "authenticated";
GRANT ALL ON TABLE "public"."custom_flowers" TO "service_role";



GRANT ALL ON TABLE "public"."customers" TO "anon";
GRANT ALL ON TABLE "public"."customers" TO "authenticated";
GRANT ALL ON TABLE "public"."customers" TO "service_role";



GRANT ALL ON TABLE "public"."newsletter_subscribers" TO "anon";
GRANT ALL ON TABLE "public"."newsletter_subscribers" TO "authenticated";
GRANT ALL ON TABLE "public"."newsletter_subscribers" TO "service_role";



GRANT ALL ON TABLE "public"."order_items" TO "anon";
GRANT ALL ON TABLE "public"."order_items" TO "authenticated";
GRANT ALL ON TABLE "public"."order_items" TO "service_role";



GRANT ALL ON TABLE "public"."orders" TO "anon";
GRANT ALL ON TABLE "public"."orders" TO "authenticated";
GRANT ALL ON TABLE "public"."orders" TO "service_role";



GRANT ALL ON TABLE "public"."product_categories" TO "anon";
GRANT ALL ON TABLE "public"."product_categories" TO "authenticated";
GRANT ALL ON TABLE "public"."product_categories" TO "service_role";



GRANT ALL ON TABLE "public"."product_images" TO "anon";
GRANT ALL ON TABLE "public"."product_images" TO "authenticated";
GRANT ALL ON TABLE "public"."product_images" TO "service_role";



GRANT ALL ON TABLE "public"."product_options" TO "anon";
GRANT ALL ON TABLE "public"."product_options" TO "authenticated";
GRANT ALL ON TABLE "public"."product_options" TO "service_role";



GRANT ALL ON TABLE "public"."product_tags" TO "anon";
GRANT ALL ON TABLE "public"."product_tags" TO "authenticated";
GRANT ALL ON TABLE "public"."product_tags" TO "service_role";



GRANT ALL ON TABLE "public"."products" TO "anon";
GRANT ALL ON TABLE "public"."products" TO "authenticated";
GRANT ALL ON TABLE "public"."products" TO "service_role";



GRANT ALL ON TABLE "public"."profiles" TO "anon";
GRANT ALL ON TABLE "public"."profiles" TO "authenticated";
GRANT ALL ON TABLE "public"."profiles" TO "service_role";



GRANT ALL ON TABLE "public"."store_settings" TO "anon";
GRANT ALL ON TABLE "public"."store_settings" TO "authenticated";
GRANT ALL ON TABLE "public"."store_settings" TO "service_role";



GRANT ALL ON TABLE "public"."tags" TO "anon";
GRANT ALL ON TABLE "public"."tags" TO "authenticated";
GRANT ALL ON TABLE "public"."tags" TO "service_role";









ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON SEQUENCES TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON FUNCTIONS TO "service_role";






ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT ALL ON TABLES TO "service_role";































