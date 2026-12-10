-- D1.2 HARDENING TESTS — DRAFT ONLY.
-- Run only after base schema + hardening patch on a disposable Postgres database.
-- This file is self-contained except for the base catalog schema and hardening patch.

\set ON_ERROR_STOP 1

-- Passes only when the statement is rejected for the EXPECTED reason:
-- same SQLSTATE and the expected constraint name or message fragment.
-- Any other error (e.g. a missing column or an unrelated check) fails the test.
create or replace function pg_temp.expect_fail(sql text, label text, expect_state text, expect_detail text)
returns void language plpgsql as $$
declare
  v_state text; v_cname text; v_msg text;
begin
  execute sql;
  raise exception 'UNEXPECTED PASS (should be rejected): %', label;
exception when others then
  if sqlerrm like 'UNEXPECTED PASS%' then raise; end if;
  get stacked diagnostics v_state = returned_sqlstate, v_cname = constraint_name, v_msg = message_text;
  if v_state is distinct from expect_state
     or (coalesce(v_cname,'') is distinct from expect_detail and position(expect_detail in v_msg) = 0) then
    raise exception 'WRONG REJECTION (%): expected % / %, got % / % / %',
      label, expect_state, expect_detail, v_state, coalesce(v_cname,'-'), v_msg;
  end if;
  raise notice 'PASS rejected as expected: % [%, %]', label, v_state, expect_detail;
end $$;

-- Fixtures.
insert into public.catalog_vendors (slug,display_name)
values ('d12-vendor','D12 Vendor');

insert into public.catalog_categories (slug,name,level)
values ('d12-parent','D12 Parent',1);
insert into public.catalog_categories (slug,name,level,parent_id)
select 'd12-child','D12 Child',2,id
from public.catalog_categories where slug='d12-parent';

insert into public.catalog_tools
  (slug,name,official_url,status,verification_status,verified_at)
values
  ('d12-active-verified','D12 Verified Tool','https://d12.example','active','verified',now());

insert into public.catalog_affiliate_programs (vendor_id,network,program_status,approved_at)
select id,'d12-test-network','approved',now()
from public.catalog_vendors where slug='d12-vendor';

insert into public.catalog_tools
  (slug,name,official_url,status,verification_status,verified_at)
values
  ('d12-related-verified','D12 Related Tool','https://related.d12.example','active','verified',now());

insert into public.catalog_sources (url,source_kind,is_official,checked_at,is_public)
values
  ('https://d12.example/pricing','official_pricing_page',true,current_date,true),
  ('https://internal.example/review','other',false,current_date,false);

insert into public.catalog_features (slug,name)
values ('d12-test-feature','D12 Test Feature');

insert into public.catalog_tool_features (tool_id,feature_id,availability,source_id)
select t.id,f.id,'included',s.id
from public.catalog_tools t
cross join public.catalog_features f
cross join public.catalog_sources s
where t.slug='d12-active-verified'
  and f.slug='d12-test-feature'
  and s.url='https://d12.example/pricing';

insert into public.catalog_tool_relations (tool_id,related_tool_id,relation,source_id)
select t.id,r.id,'alternative',s.id
from public.catalog_tools t
cross join public.catalog_tools r
cross join public.catalog_sources s
where t.slug='d12-active-verified'
  and r.slug='d12-related-verified'
  and s.url='https://d12.example/pricing';

insert into public.catalog_tool_affiliate_links (tool_id,program_id,tracking_url,is_active)
select t.id,p.id,'https://tracking.example/d12',true
from public.catalog_tools t
cross join public.catalog_affiliate_programs p
where t.slug='d12-active-verified' and p.network='d12-test-network';

insert into public.catalog_pricing_plans
  (tool_id,plan_name,is_free_tier,price_amount,currency,billing_period,pricing_basis,
   price_is_public,source_id,verification_status,observed_at)
select t.id,'D12 Verified Pro',false,49.00,'USD','monthly','per_seat',
       true,s.id,'verified',current_date
from public.catalog_tools t
cross join public.catalog_sources s
where t.slug='d12-active-verified' and s.url='https://d12.example/pricing';

insert into public.catalog_pricing_plans
  (tool_id,plan_name,is_free_tier,price_amount,currency,billing_period,pricing_basis,
   price_is_public,source_id,verification_status,observed_at)
select t.id,'D12 Unverified',false,99.00,'USD','monthly','per_seat',
       true,s.id,'unverified',current_date
from public.catalog_tools t
cross join public.catalog_sources s
where t.slug='d12-active-verified' and s.url='https://internal.example/review';

-- 1. Active tools cannot be unverified.
select pg_temp.expect_fail(
  $$insert into public.catalog_tools (slug,name,official_url,status,verification_status)
    values ('d12-active-unverified','D12 Tool','https://d12.example','active','unverified')$$,
  'active tool with unverified state',
  '23514', 'catalog_tools_active_requires_verified'
);

-- 2. Verified pricing requires source and observation date.
select pg_temp.expect_fail(
  $$insert into public.catalog_pricing_plans (tool_id,plan_name,verification_status)
    select id,'D12 Pro','verified'
    from public.catalog_tools where slug='d12-active-verified'$$,
  'verified price without evidence',
  '23514', 'catalog_pricing_verified_requires_evidence'
);

-- 3. A level-2 category cannot use a level-2 parent.
select pg_temp.expect_fail(
  $$insert into public.catalog_categories (slug,name,level,parent_id)
    select 'd12-level-three','Invalid',2,id
    from public.catalog_categories where slug='d12-child'$$,
  'level-2 category whose parent is level 2',
  'P0001', 'level-2 category must reference a level-1 parent'
);

-- 4. An approved affiliate program losing approval deactivates its links.
update public.catalog_affiliate_programs
set program_status='ended'
where network='d12-test-network';

do $$
begin
  if exists (
    select 1 from public.catalog_tool_affiliate_links l
    join public.catalog_affiliate_programs p on p.id=l.program_id
    where p.network='d12-test-network' and l.is_active=true
  ) then
    raise exception 'affiliate links remained active after approval revoked';
  end if;
end $$;

-- 5. Public roles cannot read internal aliases or private source records.
set role anon;
do $$
begin
  if exists (select 1 from public.catalog_tool_features) then
    raise exception 'unverified feature claim visible to anon';
  end if;
  if exists (select 1 from public.catalog_tool_relations) then
    raise exception 'unverified relation claim visible to anon';
  end if;
end $$;
do $$
begin
  begin
    perform * from public.catalog_tool_aliases limit 1;
    raise exception 'UNEXPECTED PASS: anon can read internal aliases';
  exception when insufficient_privilege then
    raise notice 'PASS: anon cannot read internal aliases';
  end;
end $$;
do $$
declare public_price_count integer;
begin
  select count(*) into public_price_count from public.catalog_pricing_plans;
  if public_price_count <> 1 then
    raise exception 'expected exactly one verified/public price, found %', public_price_count;
  end if;
  if exists (select 1 from public.catalog_sources where is_public=false) then
    raise exception 'private source records visible to anon';
  end if;
end $$;
reset role;

-- Once the reviewer marks a claim verified and supplies a checked date,
-- it becomes eligible for public read when its source is public.
update public.catalog_tool_features
set verification_status='verified', checked_at=current_date
where tool_id=(select id from public.catalog_tools where slug='d12-active-verified')
  and feature_id=(select id from public.catalog_features where slug='d12-test-feature');

update public.catalog_tool_relations
set verification_status='verified', checked_at=current_date
where tool_id=(select id from public.catalog_tools where slug='d12-active-verified')
  and related_tool_id=(select id from public.catalog_tools where slug='d12-related-verified');

set role anon;
do $$
begin
  if (select count(*) from public.catalog_tool_features) <> 1 then
    raise exception 'verified feature claim not publicly visible';
  end if;
  if (select count(*) from public.catalog_tool_relations) <> 1 then
    raise exception 'verified relation claim not publicly visible';
  end if;
end $$;
reset role;

select 'D1.2 HARDENING TESTS COMPLETE' as result;
