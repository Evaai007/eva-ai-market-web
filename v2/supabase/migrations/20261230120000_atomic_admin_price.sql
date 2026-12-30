-- Atomic price version changes for the isolated EVA AI MARKET V2 admin module.
-- SECURITY INVOKER keeps table RLS in force; authorization is checked in the function.
create or replace function public.admin_set_product_price(
  p_product_id uuid,
  p_currency text,
  p_amount numeric,
  p_actor_id uuid
)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  v_previous_amount numeric(18,2);
  v_price_id uuid;
begin
  if auth.uid() is null
     or auth.uid() <> p_actor_id
     or not private.is_admin() then
    raise insufficient_privilege using message = 'Admin authorization required.';
  end if;

  if p_currency !~ '^[A-Z]{3}$'
     or p_amount is null
     or p_amount < 0
     or p_amount > 9999999999999999.99 then
    raise check_violation using message = 'Invalid currency or price amount.';
  end if;

  perform 1
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise no_data_found using message = 'Product not found.';
  end if;

  select amount
    into v_previous_amount
  from public.product_prices
  where product_id = p_product_id
    and currency = p_currency
    and active = true
  for update;

  update public.product_prices
  set active = false
  where product_id = p_product_id
    and currency = p_currency
    and active = true;

  insert into public.product_prices(
    product_id, currency, amount, previous_amount, active, created_by
  )
  values (
    p_product_id, p_currency, p_amount, v_previous_amount, true, p_actor_id
  )
  returning id into v_price_id;

  insert into public.admin_audit_log(
    actor_id, action, entity_type, entity_id, metadata
  )
  values (
    p_actor_id,
    'price.create',
    'product_price',
    v_price_id,
    jsonb_build_object('product_id', p_product_id, 'currency', p_currency)
  );

  return v_price_id;
end;
$$;

revoke all on function public.admin_set_product_price(uuid, text, numeric, uuid) from public, anon;
grant execute on function public.admin_set_product_price(uuid, text, numeric, uuid) to authenticated;
