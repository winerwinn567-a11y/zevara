-- D1.2 HARDENING PATCH — DRAFT ONLY.
-- Apply only after the base catalog schema has been reviewed and only to a disposable DB.
-- Never run this file against Supabase Production.
begin;

-- A catalog tool may only be published after the record-level verification gate passes.
alter table public.catalog_tools
  add constraint catalog_tools_active_requires_verified
  check (status <> 'active' or verification_status = 'verified');

drop policy if exists catalog_tools_public_read on public.catalog_tools;
create policy catalog_tools_public_read on public.catalog_tools
  for select to anon, authenticated
  using (
    status = 'active'
    and verification_status = 'verified'
    and deleted_at is null
  );

-- Evidence URLs/metadata are internal by default. A source must be deliberately
-- marked public before it can be read through the Data API.
alter table public.catalog_sources
  add column if not exists is_public boolean not null default false;

drop policy if exists catalog_sources_public_read on public.catalog_sources;
create policy catalog_sources_public_read on public.catalog_sources
  for select to anon, authenticated using (is_public = true);

-- A public price must be verified, dated, linked to a source that is official,
-- specifically an official pricing page, and deliberately public.
alter table public.catalog_pricing_plans
  add constraint catalog_pricing_verified_requires_evidence
  check (
    verification_status <> 'verified'
    or (source_id is not null and observed_at is not null)
  );

drop policy if exists catalog_pricing_public_read on public.catalog_pricing_plans;
create policy catalog_pricing_public_read on public.catalog_pricing_plans
  for select to anon, authenticated
  using (
    price_is_public = true
    and verification_status = 'verified'
    and observed_at is not null
    and source_id is not null
    and exists (
      select 1
      from public.catalog_sources s
      where s.id = source_id
        and s.is_public = true
        and s.is_official = true
        and s.source_kind = 'official_pricing_page'
    )
    and exists (
      select 1
      from public.catalog_tools t
      where t.id = tool_id
        and t.status = 'active'
        and t.verification_status = 'verified'
        and t.deleted_at is null
    )
  );

-- Enforce that level-2 categories have a level-1 parent, including protection
-- against later demoting a parent category while children still reference it.
create or replace function public.catalog_category_parent_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare parent_level smallint;
begin
  if new.level = 2 then
    select level into parent_level
      from public.catalog_categories
      where id = new.parent_id;
    if parent_level is distinct from 1 then
      raise exception 'level-2 category must reference a level-1 parent';
    end if;
  elsif new.level = 1 and new.parent_id is not null then
    raise exception 'level-1 category cannot have a parent';
  end if;

  if tg_op = 'UPDATE' and new.level <> 1 and exists (
    select 1 from public.catalog_categories child
    where child.parent_id = new.id and child.level = 2
  ) then
    raise exception 'category with level-2 children must remain level 1';
  end if;
  return new;
end;
$$;

drop trigger if exists catalog_category_parent_guard on public.catalog_categories;
create trigger catalog_category_parent_guard
  before insert or update of level, parent_id on public.catalog_categories
  for each row execute function public.catalog_category_parent_guard();

-- Revoke active affiliate links immediately if a program loses approval.
create or replace function public.catalog_affiliate_revoke_guard()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if old.program_status = 'approved' and new.program_status <> 'approved' then
    update public.catalog_tool_affiliate_links
      set is_active = false
      where program_id = new.id and is_active = true;
  end if;
  return new;
end;
$$;

drop trigger if exists catalog_affiliate_revoke_guard on public.catalog_affiliate_programs;
create trigger catalog_affiliate_revoke_guard
  after update of program_status on public.catalog_affiliate_programs
  for each row execute function public.catalog_affiliate_revoke_guard();

-- Field-level verification for factual claims beyond the tool's identity.
-- A verified claim requires a dated evidence source and a source deliberately marked public.
alter table public.catalog_tool_features
  add column if not exists verification_status text not null default 'needs_review'
    check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  add column if not exists checked_at date,
  add constraint catalog_tool_features_verified_requires_evidence
    check (verification_status <> 'verified' or (source_id is not null and checked_at is not null));

alter table public.catalog_tool_relations
  add column if not exists verification_status text not null default 'needs_review'
    check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  add column if not exists checked_at date,
  add constraint catalog_tool_relations_verified_requires_evidence
    check (verification_status <> 'verified' or (source_id is not null and checked_at is not null));

alter table public.catalog_integrations
  add column if not exists verification_status text not null default 'needs_review'
    check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  add column if not exists checked_at date,
  add constraint catalog_integrations_verified_requires_evidence
    check (verification_status <> 'verified' or (source_id is not null and checked_at is not null));

alter table public.catalog_api_info
  add column if not exists verification_status text not null default 'needs_review'
    check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  add constraint catalog_api_info_verified_requires_evidence
    check (verification_status <> 'verified' or (source_id is not null and checked_at is not null));

alter table public.catalog_security_facts
  add column if not exists verification_status text not null default 'needs_review'
    check (verification_status in ('unverified','needs_review','verified','disputed','stale'));

drop policy if exists catalog_tool_features_public_read on public.catalog_tool_features;
create policy catalog_tool_features_public_read on public.catalog_tool_features
  for select to anon, authenticated
  using (
    verification_status = 'verified'
    and exists (select 1 from public.catalog_sources s
      where s.id = source_id and s.is_public = true)
    and exists (select 1 from public.catalog_tools t
      where t.id = tool_id and t.status = 'active'
        and t.verification_status = 'verified' and t.deleted_at is null)
  );

drop policy if exists catalog_integrations_public_read on public.catalog_integrations;
create policy catalog_integrations_public_read on public.catalog_integrations
  for select to anon, authenticated
  using (
    verification_status = 'verified'
    and exists (select 1 from public.catalog_sources s
      where s.id = source_id and s.is_public = true)
    and exists (select 1 from public.catalog_tools t
      where t.id = tool_id and t.status = 'active'
        and t.verification_status = 'verified' and t.deleted_at is null)
  );

drop policy if exists catalog_api_info_public_read on public.catalog_api_info;
create policy catalog_api_info_public_read on public.catalog_api_info
  for select to anon, authenticated
  using (
    verification_status = 'verified'
    and exists (select 1 from public.catalog_sources s
      where s.id = source_id and s.is_public = true)
    and exists (select 1 from public.catalog_tools t
      where t.id = tool_id and t.status = 'active'
        and t.verification_status = 'verified' and t.deleted_at is null)
  );

drop policy if exists catalog_security_facts_public_read on public.catalog_security_facts;
create policy catalog_security_facts_public_read on public.catalog_security_facts
  for select to anon, authenticated
  using (
    verification_status = 'verified'
    and exists (select 1 from public.catalog_sources s
      where s.id = source_id and s.is_public = true and s.is_official = true)
    and exists (select 1 from public.catalog_tools t
      where t.id = tool_id and t.status = 'active'
        and t.verification_status = 'verified' and t.deleted_at is null)
  );

-- Keep aliases internal until a separate alias-verification/publication contract exists.
drop policy if exists catalog_tool_aliases_public_read on public.catalog_tool_aliases;
revoke select on public.catalog_tool_aliases from anon, authenticated;

-- Relations must not expose an unverified or unpublished related product.
drop policy if exists catalog_tool_relations_public_read on public.catalog_tool_relations;
create policy catalog_tool_relations_public_read on public.catalog_tool_relations
  for select to anon, authenticated
  using (
    verification_status = 'verified'
    and exists (
      select 1 from public.catalog_sources s
      where s.id = source_id and s.is_public = true
    )
    and exists (
      select 1 from public.catalog_tools source_tool
      where source_tool.id = tool_id
        and source_tool.status = 'active'
        and source_tool.verification_status = 'verified'
        and source_tool.deleted_at is null
    )
    and exists (
      select 1 from public.catalog_tools related_tool
      where related_tool.id = related_tool_id
        and related_tool.status = 'active'
        and related_tool.verification_status = 'verified'
        and related_tool.deleted_at is null
    )
  );

commit;
