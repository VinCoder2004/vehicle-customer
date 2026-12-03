-- Customer side: DEMO online checkout (no real payment). Version 2, written for your real schema.
-- When a customer completes the demo checkout, in ONE transaction this:
--   * locks the chosen unit and checks it is still "In Stock" and its model is active
--   * marks that unit "Sold"                          (admin Inventory)
--   * subtracts 1 from vehicle_products.stock         (admin low-stock alerts)
--   * finds the customer by email (or creates one) and creates a "Paid" order (SO-xxxx numbering)
--   * writes an Activity Log entry
-- Changes no existing table, policy, view or admin function. Safe to re-run.
--
-- KILL SWITCH (stop all online checkouts instantly, no deploy needed):
--   insert into vehicle_settings (key, value) values ('online_checkout_enabled', 'false')
--   on conflict (key) do update set value = 'false';
-- Turn back on: set the value to 'true' (or delete that row).

drop function if exists vehicle_insert_dynamic(text, jsonb);  -- only existed in version 1

create or replace function vehicle_checkout_demo(
  p_unit_id text,
  p_name text,
  p_phone text,
  p_email text,
  p_city text,
  p_method text default 'Online payment (demo)'
)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_switch jsonb;
  v_unit record;
  v_customer_id bigint;
  v_order_id text;
begin
  -- kill switch (checkout is enabled when the setting does not exist)
  select value into v_switch from vehicle_settings where key = 'online_checkout_enabled';
  if v_switch is not null and v_switch <> 'true'::jsonb then
    raise exception 'checkout_disabled';
  end if;

  -- input checks
  p_unit_id := btrim(coalesce(p_unit_id, ''));
  p_name := btrim(coalesce(p_name, ''));
  p_phone := btrim(coalesce(p_phone, ''));
  p_email := lower(btrim(coalesce(p_email, '')));
  p_city := btrim(coalesce(p_city, ''));
  p_method := left(btrim(coalesce(p_method, '')), 60);
  if p_unit_id !~ '^[A-Za-z0-9_-]{1,64}$'
     or char_length(p_name) not between 2 and 80
     or p_phone !~ '^\+?[0-9][0-9 -]{8,16}$'
     or p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or char_length(p_email) > 120
     or char_length(p_city) not between 2 and 80 then
    raise exception 'invalid_input';
  end if;

  -- throttle: nobody can empty the lot (max 20 checkouts per hour overall)
  if (select count(*) from vehicle_activity_log
      where action = 'online_checkout' and created_at > now() - interval '1 hour') >= 20 then
    raise exception 'busy';
  end if;

  -- lock the unit so two people cannot buy the same car
  select u.id, u.product_sku, u.price, u.status into v_unit
  from vehicle_units u where u.id = p_unit_id for update;
  if not found or v_unit.status <> 'In Stock'
     or not coalesce((select p.active from vehicle_products p where p.sku = v_unit.product_sku), false) then
    raise exception 'unit_unavailable';
  end if;

  update vehicle_products set stock = stock - 1 where sku = v_unit.product_sku and stock > 0;
  if not found then raise exception 'unit_unavailable'; end if;
  update vehicle_units set status = 'Sold' where id = v_unit.id;

  -- customer: reuse an existing one by email and never overwrite its details
  select id into v_customer_id from vehicle_customers where lower(email) = p_email order by id limit 1;
  if v_customer_id is null then
    begin
      insert into vehicle_customers (name, email, phone, city) values (p_name, p_email, p_phone, p_city);
    exception when not_null_violation then  -- id has no default in this database
      insert into vehicle_customers (id, name, email, phone, city)
      values ((select coalesce(max(id), 0) + 1 from vehicle_customers), p_name, p_email, p_phone, p_city);
    end;
    select id into v_customer_id from vehicle_customers where lower(email) = p_email order by id limit 1;
  end if;

  insert into vehicle_orders (customer_id, product_sku, amount, quantity, ordered_at, status,
                              payment_method, notes, financing_status, city)
  values (v_customer_id, v_unit.product_sku, v_unit.price, 1, current_date, 'Paid',
          'Bank Transfer',
          left('Online checkout (demo) · ' || p_method || ' · unit ' || v_unit.id, 250),
          'Not applicable', p_city)
  returning id into v_order_id;

  insert into vehicle_activity_log (actor, action, entity, entity_id, detail)
  values ('online checkout', 'online_checkout', 'order', v_order_id,
          left('Demo payment (' || p_method || ') for unit ' || v_unit.id || ' by ' || p_name, 250));

  return v_order_id;
end $$;

revoke all on function vehicle_checkout_demo(text, text, text, text, text, text) from public;
grant execute on function vehicle_checkout_demo(text, text, text, text, text, text) to anon, authenticated;

-- check: the shop (anon) should be able to run ONLY this function
select p.proname,
       has_function_privilege('anon', p.oid, 'execute') as anon_can_execute
from pg_proc p
where p.pronamespace = 'public'::regnamespace and p.proname like '%vehicle%'
order by 1;

-- To test from SQL (this REALLY buys one car; cancel the order in the admin to put it back):
--   select vehicle_checkout_demo('ST-2001', 'Test Buyer', '09171234567', 'test@example.com', 'Bacolod City', 'GCash (demo)');
