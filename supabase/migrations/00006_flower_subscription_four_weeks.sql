create or replace function public.create_flower_subscription_order(
  p_plan_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_organization text,
  p_delivery_address text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer uuid;
  v_order uuid;
  v_plan_title text;
  v_plan_price bigint;
  v_plan_image text;
  v_notes text;
begin
  if length(trim(coalesce(p_customer_name, ''))) < 2 then
    raise exception 'INVALID_NAME';
  end if;
  if length(regexp_replace(trim(coalesce(p_customer_phone, '')), '\D', '', 'g')) < 10 then
    raise exception 'INVALID_PHONE';
  end if;
  if length(trim(coalesce(p_organization, ''))) < 2 then
    raise exception 'INVALID_ORGANIZATION';
  end if;
  if length(trim(coalesce(p_delivery_address, ''))) < 5 then
    raise exception 'INVALID_ADDRESS';
  end if;

  select title, price, image_path
    into v_plan_title, v_plan_price, v_plan_image
    from public.flower_subscription_plans
    where id = p_plan_id and is_published = true;

  if v_plan_title is null then
    raise exception 'PLAN_NOT_FOUND';
  end if;

  insert into public.customers (name, phone)
  values (trim(p_customer_name), regexp_replace(trim(p_customer_phone), '[\s-]', '', 'g'))
  on conflict (phone) do update set name = excluded.name
  returning id into v_customer;

  v_order := gen_random_uuid();
  v_notes := concat_ws(
    E'\n',
    'اشتراک گل هفتگی چهار هفته‌ای (۴ تحویل)',
    'محل / شرکت: ' || trim(p_organization),
    nullif(trim(coalesce(p_notes, '')), '')
  );

  insert into public.orders (
    id, customer_id, order_number, status, subtotal, delivery_fee, total,
    customer_name, customer_phone, delivery_address, notes
  ) values (
    v_order, v_customer, public.generate_order_number(), 'pending_payment',
    v_plan_price, 0, v_plan_price,
    trim(p_customer_name), regexp_replace(trim(p_customer_phone), '[\s-]', '', 'g'),
    trim(p_delivery_address), v_notes
  );

  insert into public.order_items (
    order_id, product_id, product_title, product_image,
    quantity, unit_price, selected_options
  ) values (
    v_order, null, 'اشتراک چهار هفته‌ای گل هفتگی — ' || v_plan_title, v_plan_image,
    1, v_plan_price,
    jsonb_build_object(
      'نوع سفارش', 'اشتراک گل هفتگی',
      'مدت اشتراک', '۴ هفته',
      'تعداد تحویل', '۴ تحویل هفتگی',
      'طرح اشتراک', v_plan_title,
      'plan_id', p_plan_id
    )
  );

  return v_order;
end $$;

revoke all on function public.create_flower_subscription_order(uuid, text, text, text, text, text) from public;
grant execute on function public.create_flower_subscription_order(uuid, text, text, text, text, text) to anon, authenticated;

update public.order_items
set product_title = replace(product_title, 'اشتراک چهارماهه گل هفتگی', 'اشتراک چهار هفته‌ای گل هفتگی'),
    selected_options = (selected_options - 'برنامه تحویل')
      || jsonb_build_object(
        'مدت اشتراک', '۴ هفته',
        'تعداد تحویل', '۴ تحویل هفتگی'
      )
where selected_options ? 'plan_id';

update public.orders
set notes = replace(notes, 'اشتراک گل هفتگی چهارماهه', 'اشتراک گل هفتگی چهار هفته‌ای (۴ تحویل)')
where notes like '%اشتراک گل هفتگی چهارماهه%';
