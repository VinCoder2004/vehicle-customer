-- Customer side, phase 1: public vehicle catalog (browse only).
-- Adds ONE read-only view. Changes no admin table, policy or function.
-- Shows only safe fields: never margin, cost or customer data.
-- Run once in the Supabase SQL Editor (safe to re-run).

create or replace view vehicle_catalog with (security_invoker = false) as
select u.id as unit_id,
       p.sku,
       p.name,
       p.brand,
       p.category,
       p.kind,
       coalesce(u.model_year, p.model_year) as model_year,
       p.mileage_km,
       p.fuel,
       p.transmission,
       u.color,
       u.price,
       u.status,
       u.added_at
from vehicle_units u
join vehicle_products p on p.sku = u.product_sku
where u.status in ('In Stock', 'Reserved');

revoke all on vehicle_catalog from anon, authenticated;
grant select on vehicle_catalog to anon, authenticated;

-- quick check
select count(*) as catalog_units,
       count(*) filter (where status = 'In Stock') as available_units
from vehicle_catalog;

-- Optional safety test, run separately (the second query SHOULD fail with "permission denied"):
--   begin; set local role anon;
--   select count(*) from vehicle_catalog;
--   select count(*) from vehicle_orders;
--   rollback;
