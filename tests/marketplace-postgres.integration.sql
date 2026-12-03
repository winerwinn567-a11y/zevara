-- PostgreSQL integration tests for the marketplace migration.
-- Run after applying 20261202090000_marketplace_foundation.sql as the database owner.
\set ON_ERROR_STOP on

insert into auth.users (id) values
  ('10000000-0000-4000-8000-000000000001'),
  ('10000000-0000-4000-8000-000000000002')
on conflict do nothing;

insert into public.marketplace_sellers
  (id, owner_user_id, seller_type, display_name, legal_name, country_code, contact_email, verification_status)
values
  ('20000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000001','independent_creator','Verified Creator','Private Legal Name','ID','private@example.test','verified'),
  ('20000000-0000-4000-8000-000000000002','10000000-0000-4000-8000-000000000002','software_company','Pending Vendor','Pending Legal Name','US','pending@example.test','pending')
on conflict do nothing;

insert into public.marketplace_products
  (id, seller_id, slug, title, description, product_type, category, official_website_url, price_minor, currency,
   license_summary, delivery_method, support_contact, refund_policy, rights_attested, moderation_status, is_active)
values
  ('30000000-0000-4000-8000-000000000001','20000000-0000-4000-8000-000000000001',
   'approved-item','Approved item','A verified digital item for marketplace integration testing.',
   'template','business','https://seller.example.test/product',1000,'USD','Personal commercial license for this example item.',
   'secure_download','support@example.test','Refunds handled under the published policy for this test item.',
   true,'approved',true),
  ('30000000-0000-4000-8000-000000000002','20000000-0000-4000-8000-000000000001',
   'draft-item','Draft item','A draft digital item for marketplace integration testing.',
   'template','business','https://seller.example.test/draft-item',1000,'USD','Personal commercial license for this example item.',
   'secure_download','support@example.test','Refunds handled under the published policy for this test item.',
   true,'draft',false)
on conflict do nothing;

-- Anonymous visitors must see only approved products and the safe public seller view.
set role anon;
select set_config('request.jwt.claim.role','anon',false);
do $$
begin
  if (select count(*) from public.marketplace_products) <> 1 then
    raise exception 'Anonymous product visibility must include only one approved active product';
  end if;
  if (select count(*) from public.marketplace_public_sellers) <> 1 then
    raise exception 'Anonymous seller visibility must include only verified sellers with live products';
  end if;
  if exists (
    select 1 from information_schema.columns
    where table_schema='public' and table_name='marketplace_public_sellers'
      and column_name in ('legal_name','contact_email','verification_provider','verification_reference')
  ) then
    raise exception 'Private seller fields leaked into public seller view';
  end if;
end $$;
reset role;

-- Authenticated users cannot change seller verification; product moderation is limited to submission.
do $$
begin
  if has_column_privilege('authenticated','public.marketplace_sellers','verification_status','UPDATE') then
    raise exception 'Authenticated users must not update seller verification';
  end if;
  if not has_column_privilege('authenticated','public.marketplace_products','moderation_status','UPDATE') then
    raise exception 'Authenticated sellers need a narrowly scoped submission privilege';
  end if;
end $$;

-- The verified seller can create their own draft; an unverified seller cannot.
set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
select set_config('request.jwt.claim.role','authenticated',false);
insert into public.marketplace_products
  (seller_id, slug, title, description, product_type, category, official_website_url, price_minor, currency,
   license_summary, delivery_method, support_contact, refund_policy, rights_attested)
values
  ('20000000-0000-4000-8000-000000000001','seller-owned-draft','Seller owned draft',
   'A seller-owned draft digital item for marketplace integration testing.',
   'template','business','https://seller.example.test/draft',0,'USD','Personal use license terms for the draft item.',
   'vendor_external','help@example.test','Refund policy details for this draft test item.',true);

do $$
begin
  if not exists (
    select 1 from public.marketplace_products where slug='seller-owned-draft'
  ) then
    raise exception 'Verified seller could not read their own draft';
  end if;
  update public.marketplace_products set moderation_status='pending_review'
    where slug='seller-owned-draft';
  if not exists (select 1 from public.marketplace_products where slug='seller-owned-draft' and moderation_status='pending_review') then
    raise exception 'Verified seller could not submit their own draft for review';
  end if;
  update public.marketplace_products set moderation_status='approved'
    where slug='seller-owned-draft';
  if exists (select 1 from public.marketplace_products where slug='seller-owned-draft' and moderation_status='approved') then
    raise exception 'Seller unexpectedly approved their own product';
  end if;
end $$;
reset role;

set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',false);
select set_config('request.jwt.claim.role','authenticated',false);
do $$
begin
  begin
    insert into public.marketplace_products
      (seller_id, slug, title, description, product_type, category, official_website_url, price_minor, currency,
       license_summary, delivery_method, support_contact, refund_policy, rights_attested)
    values
      ('20000000-0000-4000-8000-000000000002','unverified-draft','Unverified draft',
       'An unverified seller must not be able to create a marketplace product.',
       'template','business','https://pending.example.test/product',0,'USD','Personal use license terms for the draft item.',
       'vendor_external','help@example.test','Refund policy details for this draft test item.',true);
    raise exception 'Unverified seller unexpectedly created a product';
  exception when insufficient_privilege or check_violation then
    null;
  end;
end $$;
reset role;

select 'Marketplace PostgreSQL integration checks passed.' as result;
