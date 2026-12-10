-- Behavioral tests for the draft. Run ONLY against a throwaway database.
\set ON_ERROR_STOP 1
create or replace function pg_temp.expect_fail(sql text, label text) returns void language plpgsql as $$
begin
  execute sql;
  raise exception 'UNEXPECTED PASS (should be rejected): %', label;
exception when others then
  if sqlerrm like 'UNEXPECTED PASS%' then raise; end if;
  raise notice 'PASS rejected as expected: %', label;
end $$;

-- Fixtures (should succeed)
insert into public.catalog_vendors (slug, display_name) values ('acme','Acme Inc');
insert into public.catalog_categories (slug,name,level) values ('crm','CRM',1);
insert into public.catalog_categories (slug,name,level,parent_id)
  select 'sales-crm','Sales CRM',2,id from public.catalog_categories where slug='crm';
insert into public.catalog_tools (slug,name,vendor_id,primary_category_id,official_url,status,verification_status,verified_at,legacy_catalog_id)
  select 'acme-crm','Acme CRM',v.id,c.id,'https://acme.example','active','verified',now(),1
  from public.catalog_vendors v, public.catalog_categories c where v.slug='acme' and c.slug='crm';
insert into public.catalog_tools (slug,name,official_url,status) values ('draft-tool','Draft Tool','https://draft.example','draft');
insert into public.catalog_tools (slug,name,official_url,status) values ('other-tool','Other Tool','https://other.example','active');
insert into public.catalog_affiliate_programs (vendor_id,network,program_status)
  select id,'partner-net','pending' from public.catalog_vendors where slug='acme';
insert into public.catalog_sources (url,source_kind,is_official,checked_at) values ('https://acme.example/pricing','official_pricing_page',true,current_date);

-- 1. Must be rejected
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url) values ('Bad Slug','x','https://x.example')$$, 'uppercase/space slug');
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url) values ('http-tool','x','http://x.example')$$, 'non-https official_url');
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url,verification_status) values ('no-time','x','https://y.example','verified')$$, 'verified without verified_at');
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url,status) values ('bad-status','x','https://y.example','bogus')$$, 'invalid status value');
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url,legacy_catalog_id) values ('dup-legacy','x','https://y.example',1)$$, 'duplicate legacy_catalog_id');
select pg_temp.expect_fail($$insert into public.catalog_categories (slug,name,level) values ('lvl2-no-parent','x',2)$$, 'level 2 without parent');
select pg_temp.expect_fail($$insert into public.catalog_categories (slug,name,level,parent_id) select 'lvl1-with-parent','x',1,id from public.catalog_categories where slug='crm'$$, 'level 1 with parent');
select pg_temp.expect_fail($$insert into public.catalog_tool_relations select t.id,t.id,'alternative' from public.catalog_tools t where t.slug='other-tool'$$, 'self-relation');
select pg_temp.expect_fail($$insert into public.catalog_tool_categories select t.id,c.id,true from public.catalog_tools t, public.catalog_categories c where t.slug='acme-crm' and c.slug='crm'
   union all select t.id,c.id,true from public.catalog_tools t, public.catalog_categories c where t.slug='acme-crm' and c.slug='sales-crm'$$, 'two primary categories for one tool');
select pg_temp.expect_fail($$insert into public.catalog_tool_affiliate_links (tool_id,program_id,tracking_url,is_active)
   select t.id,p.id,'https://track.example/x',true from public.catalog_tools t, public.catalog_affiliate_programs p where t.slug='other-tool'$$, 'active affiliate link while program is pending');
select pg_temp.expect_fail($$insert into public.catalog_marketplace_profiles (tool_id,checkout_enabled,vendor_consent)
   select id,true,false from public.catalog_tools where slug='other-tool'$$, 'checkout enabled without vendor consent');
select pg_temp.expect_fail($$insert into public.catalog_pricing_plans (tool_id,plan_name,is_free_tier,price_amount)
   select id,'Free',true,9 from public.catalog_tools where slug='other-tool'$$, 'free tier with non-zero price');

-- 2. Must succeed
insert into public.catalog_tool_categories select t.id,c.id,true from public.catalog_tools t, public.catalog_categories c where t.slug='acme-crm' and c.slug='sales-crm';
insert into public.catalog_tool_relations select t.id,o.id,'alternative' from public.catalog_tools t, public.catalog_tools o where t.slug='acme-crm' and o.slug='other-tool';
insert into public.catalog_tool_aliases (tool_id,alias,kind) select id,'Acme Customer Hub','former_name' from public.catalog_tools where slug='acme-crm';
insert into public.catalog_pricing_plans (tool_id,plan_name,is_free_tier,price_amount,currency,billing_period,pricing_basis,verification_status,observed_at)
  select id,'Pro',false,29.00,'USD','monthly','per_seat','verified',current_date from public.catalog_tools where slug='acme-crm';
insert into public.catalog_marketplace_profiles (tool_id,listing_status) select id,'not_listed' from public.catalog_tools where slug='draft-tool';
insert into public.catalog_marketplace_profiles (tool_id,checkout_enabled,vendor_consent,listing_status)
  select id,false,false,'not_listed' from public.catalog_tools where slug='other-tool';
select 'PASS positive inserts' as result;

-- 3. Affiliate guard: approved program allows active link
update public.catalog_affiliate_programs set program_status='approved', approved_at=now() where network='partner-net';
insert into public.catalog_tool_affiliate_links (tool_id,program_id,tracking_url,is_active)
  select t.id,p.id,'https://track.example/acme',true from public.catalog_tools t, public.catalog_affiliate_programs p where t.slug='acme-crm' and p.network='partner-net';
select 'PASS approved program allows active link' as result;

-- 4. Row Level Security as anon
set role anon;
select count(*) as anon_visible_tools from public.catalog_tools;          -- expect 2 (acme-crm, other-tool); draft-tool hidden
select count(*) as anon_visible_pricing from public.catalog_pricing_plans; -- expect 1
select pg_temp.expect_fail($$insert into public.catalog_tools (slug,name,official_url) values ('anon-write','x','https://x.example')$$, 'anon insert into catalog_tools');
select pg_temp.expect_fail($$select * from public.catalog_affiliate_programs$$, 'anon read of internal affiliate table');
select pg_temp.expect_fail($$select * from public.catalog_verification_events$$, 'anon read of verification history');
reset role;
select 'ALL BEHAVIOR TESTS COMPLETE' as result;
