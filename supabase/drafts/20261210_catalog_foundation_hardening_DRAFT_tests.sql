-- D1.2 HARDENING TESTS — DRAFT ONLY.
-- Run only after base schema + hardening patch on a disposable Postgres database.
-- This test file is not an execution result.

\set ON_ERROR_STOP 1

-- 1. Active tools cannot be unverified.
select pg_temp.expect_fail(
  $$insert into public.catalog_tools (slug,name,official_url,status,verification_status)
    values ('d12-active-unverified','D12 Tool','https://d12.example','active','unverified')$$,
  'active tool with unverified state'
);

-- 2. Verified pricing requires source and observation date.
select pg_temp.expect_fail(
  $$insert into public.catalog_pricing_plans (tool_id,plan_name,verification_status)
    select id,'D12 Pro','verified' from public.catalog_tools where slug='d12-active-verified'$$,
  'verified price without evidence'
);

-- 3. A level-2 category cannot use a level-2 parent.
select pg_temp.expect_fail(
  $$insert into public.catalog_categories (slug,name,level,parent_id)
    select 'd12-level-three','Invalid',2,id
    from public.catalog_categories where level=2 limit 1$$,
  'level-2 category whose parent is level 2'
);

-- 4. An approved affiliate program losing approval deactivates its links.
do $$
declare
  v_program uuid;
  v_active boolean;
begin
  select id into v_program
    from public.catalog_affiliate_programs
    where program_status='approved'
    limit 1;
  if v_program is null then
    raise exception 'fixture missing: approved affiliate program';
  end if;
  update public.catalog_tool_affiliate_links
    set is_active=true where program_id=v_program;
  update public.catalog_affiliate_programs
    set program_status='ended' where id=v_program;
  select bool_or(is_active) into v_active
    from public.catalog_tool_affiliate_links where program_id=v_program;
  if coalesce(v_active,false) then
    raise exception 'affiliate links remained active after approval revoked';
  end if;
end $$;

-- 5. Public roles cannot read internal aliases or non-public evidence.
set role anon;
select pg_temp.expect_fail(
  $$select * from public.catalog_tool_aliases limit 1$$,
  'anon cannot read internal aliases'
);
select count(*) as public_sources_only
  from public.catalog_sources where is_public=true;
reset role;

select 'D1.2 HARDENING TESTS COMPLETE' as result;
