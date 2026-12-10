-- =====================================================================
-- DRAFT — NOT FOR PRODUCTION. Do not apply to Supabase without explicit approval.
-- Catalog foundation for BENITEZH: tools, taxonomy, pricing, sources,
-- verification history, alternatives, integrations, vendors, affiliate status,
-- marketplace readiness. Designed for 5,000–10,000+ tools.
-- Lives in supabase/drafts/ (NOT supabase/migrations/) so it cannot be applied by accident.
-- =====================================================================

create schema if not exists extensions;
create extension if not exists pg_trgm with schema extensions;

-- ---------- Controlled vocabularies (enforced with CHECK, easy to extend) ----------
-- Using text + CHECK instead of Postgres ENUM so new values need no type migration.

-- ---------- Vendors (companies that own one or more tools) ----------
create table if not exists public.catalog_vendors (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) between 2 and 120),
  legal_name      text,
  display_name    text not null check (length(btrim(display_name)) between 1 and 200),
  website_url     text check (website_url is null or website_url ~ '^https://'),
  country_code    char(2) check (country_code is null or country_code ~ '^[A-Z]{2}$'),
  status          text not null default 'active' check (status in ('active','acquired','defunct','unverified')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  deleted_at      timestamptz
);

-- ---------- Categories (tree: level 1 = category, level 2 = subcategory) ----------
create table if not exists public.catalog_categories (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name            text not null check (length(btrim(name)) between 1 and 160),
  description     text,
  parent_id       uuid references public.catalog_categories(id) on delete restrict,
  level           smallint not null check (level in (1,2)),
  sort_order      integer not null default 0,
  is_active       boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint catalog_categories_level_parent check (
    (level = 1 and parent_id is null) or (level = 2 and parent_id is not null)
  )
);

-- ---------- Tools (the core record) ----------
create table if not exists public.catalog_tools (
  id                  uuid primary key default gen_random_uuid(),
  slug                text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) between 2 and 160),
  name                text not null check (length(btrim(name)) between 1 and 200),
  vendor_id           uuid references public.catalog_vendors(id) on delete restrict,
  primary_category_id uuid references public.catalog_categories(id) on delete restrict,
  official_url        text not null check (official_url ~ '^https://'),
  logo_url            text check (logo_url is null or logo_url ~ '^https://'),
  short_description   text check (short_description is null or length(short_description) <= 320),
  description         text,
  best_for            text,
  target_industries   text[] not null default '{}',
  target_users        text[] not null default '{}',
  -- Publication lifecycle. Public readers only ever see 'active'.
  status              text not null default 'draft'
                      check (status in ('draft','needs_review','active','archived')),
  -- Verification state of the record as a whole (per-field detail lives in catalog_verification_events).
  verification_status text not null default 'unverified'
                      check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  verified_at         timestamptz,
  -- Legacy traceability: maps back to features/catalog.json so migration is reversible.
  legacy_catalog_id   integer unique,
  legacy_slug         text,
  import_batch_id     uuid,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  deleted_at          timestamptz,
  constraint catalog_tools_verified_has_time check (
    verification_status <> 'verified' or verified_at is not null
  )
);

-- Many-to-many: a tool can belong to several categories/subcategories.
create table if not exists public.catalog_tool_categories (
  tool_id     uuid not null references public.catalog_tools(id) on delete cascade,
  category_id uuid not null references public.catalog_categories(id) on delete restrict,
  is_primary  boolean not null default false,
  primary key (tool_id, category_id)
);
-- At most one primary category per tool.
create unique index if not exists catalog_tool_one_primary
  on public.catalog_tool_categories(tool_id) where is_primary;

-- Name history and rebrands (e.g. ConvertKit -> Kit). Preserves search and duplicate detection.
create table if not exists public.catalog_tool_aliases (
  id          uuid primary key default gen_random_uuid(),
  tool_id     uuid not null references public.catalog_tools(id) on delete cascade,
  alias       text not null check (length(btrim(alias)) between 1 and 200),
  kind        text not null check (kind in ('former_name','rebrand','variant','search_term')),
  valid_from  date,
  valid_to    date,
  unique (tool_id, alias)
);

-- ---------- Sources (every factual claim points here) ----------
create table if not exists public.catalog_sources (
  id            uuid primary key default gen_random_uuid(),
  url           text not null check (url ~ '^https://'),
  source_kind   text not null check (source_kind in (
                  'official_product_page','official_pricing_page','official_docs',
                  'official_security_page','official_trust_center','official_api_docs',
                  'official_status_page','marketplace_listing','third_party_review','other')),
  is_official   boolean not null default false,
  checked_at    date not null,
  http_status   smallint,
  content_hash  text,
  created_at    timestamptz not null default now(),
  unique (url, checked_at)
);

-- ---------- Pricing (one row per plan variant, per observation) ----------
create table if not exists public.catalog_pricing_plans (
  id                  uuid primary key default gen_random_uuid(),
  tool_id             uuid not null references public.catalog_tools(id) on delete cascade,
  plan_name           text not null check (length(btrim(plan_name)) between 1 and 160),
  is_free_tier        boolean not null default false,
  trial_days          smallint check (trial_days is null or trial_days between 0 and 365),
  price_amount        numeric(12,2) check (price_amount is null or price_amount >= 0),
  currency            char(3) check (currency is null or currency ~ '^[A-Z]{3}$'),
  billing_period      text check (billing_period is null or billing_period in ('monthly','yearly','one_time','usage_based','custom')),
  pricing_basis       text check (pricing_basis is null or pricing_basis in ('per_seat','account_total','usage','custom')),
  price_is_public     boolean not null default true,
  source_id           uuid references public.catalog_sources(id) on delete restrict,
  verification_status text not null default 'unverified'
                      check (verification_status in ('unverified','needs_review','verified','disputed','stale')),
  observed_at         date,
  created_at          timestamptz not null default now(),
  constraint catalog_pricing_free_has_no_price check (not is_free_tier or price_amount is null or price_amount = 0)
);
create index if not exists catalog_pricing_tool on public.catalog_pricing_plans(tool_id);

-- ---------- Features (shared vocabulary) and tool capabilities ----------
create table if not exists public.catalog_features (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null,
  category_id uuid references public.catalog_categories(id) on delete set null
);
create table if not exists public.catalog_tool_features (
  tool_id     uuid not null references public.catalog_tools(id) on delete cascade,
  feature_id  uuid not null references public.catalog_features(id) on delete restrict,
  availability text not null default 'included'
              check (availability in ('included','add_on','higher_tier','limited','not_available','unknown')),
  source_id   uuid references public.catalog_sources(id) on delete restrict,
  primary key (tool_id, feature_id)
);

-- ---------- Alternatives and competitors (directed, deduplicated) ----------
create table if not exists public.catalog_tool_relations (
  tool_id          uuid not null references public.catalog_tools(id) on delete cascade,
  related_tool_id  uuid not null references public.catalog_tools(id) on delete cascade,
  relation         text not null check (relation in ('alternative','competitor','replaces','complements')),
  source_id        uuid references public.catalog_sources(id) on delete restrict,
  primary key (tool_id, related_tool_id, relation),
  constraint catalog_tool_relations_not_self check (tool_id <> related_tool_id)
);

-- ---------- Integrations and compatibility ----------
create table if not exists public.catalog_integrations (
  id                   uuid primary key default gen_random_uuid(),
  tool_id              uuid not null references public.catalog_tools(id) on delete cascade,
  integrates_with_name text not null,
  integrates_with_tool_id uuid references public.catalog_tools(id) on delete set null,
  direction            text not null default 'bidirectional' check (direction in ('bidirectional','inbound','outbound')),
  method               text check (method is null or method in ('native','zapier','api','webhook','marketplace','other')),
  source_id            uuid references public.catalog_sources(id) on delete restrict,
  unique (tool_id, integrates_with_name, method)
);

-- ---------- API information ----------
create table if not exists public.catalog_api_info (
  tool_id        uuid primary key references public.catalog_tools(id) on delete cascade,
  has_public_api boolean not null,
  api_docs_url   text check (api_docs_url is null or api_docs_url ~ '^https://'),
  auth_methods   text[] not null default '{}',
  rate_limit_note text,
  source_id      uuid references public.catalog_sources(id) on delete restrict,
  checked_at     date
);

-- ---------- Security and privacy facts (only from official sources) ----------
create table if not exists public.catalog_security_facts (
  id          uuid primary key default gen_random_uuid(),
  tool_id     uuid not null references public.catalog_tools(id) on delete cascade,
  fact_kind   text not null check (fact_kind in ('certification','data_residency','encryption','sso','privacy_policy','dpa_available','breach_disclosure')),
  fact_value  text not null,
  source_id   uuid not null references public.catalog_sources(id) on delete restrict,
  checked_at  date not null,
  unique (tool_id, fact_kind, fact_value)
);

-- ---------- Verification history (append-only audit trail) ----------
create table if not exists public.catalog_verification_events (
  id              bigint generated always as identity primary key,
  tool_id         uuid not null references public.catalog_tools(id) on delete cascade,
  field_path      text not null,
  previous_value  jsonb,
  new_value       jsonb,
  outcome         text not null check (outcome in ('confirmed','changed','disputed','source_unreachable','no_change')),
  source_id       uuid references public.catalog_sources(id) on delete restrict,
  verified_by     text not null,
  verified_at     timestamptz not null default now(),
  note            text
);
create index if not exists catalog_verification_tool_time on public.catalog_verification_events(tool_id, verified_at desc);

-- ---------- Affiliate programs and link status ----------
create table if not exists public.catalog_affiliate_programs (
  id                   uuid primary key default gen_random_uuid(),
  vendor_id            uuid not null references public.catalog_vendors(id) on delete cascade,
  network              text,
  program_status       text not null default 'none'
                       check (program_status in ('none','applied','pending','approved','rejected','not_eligible','ended')),
  commission_summary   text,
  terms_url            text check (terms_url is null or terms_url ~ '^https://'),
  disclosure_required  boolean not null default true,
  approved_at          timestamptz,
  checked_at           date,
  unique (vendor_id, network)
);
create table if not exists public.catalog_tool_affiliate_links (
  id           uuid primary key default gen_random_uuid(),
  tool_id      uuid not null references public.catalog_tools(id) on delete cascade,
  program_id   uuid not null references public.catalog_affiliate_programs(id) on delete cascade,
  tracking_url text not null check (tracking_url ~ '^https://'),
  is_active    boolean not null default false,
  created_at   timestamptz not null default now(),
  unique (tool_id, program_id)
);

-- A tool affiliate link may only be active when its program is approved.
create or replace function public.catalog_affiliate_link_guard() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.is_active and not exists (
    select 1 from public.catalog_affiliate_programs p
    where p.id = new.program_id and p.program_status = 'approved') then
    raise exception 'affiliate link cannot be active unless its program is approved';
  end if;
  return new;
end $$;
create trigger catalog_affiliate_link_guard before insert or update on public.catalog_tool_affiliate_links
  for each row execute function public.catalog_affiliate_link_guard();

-- ---------- Marketplace readiness (no transactions yet; flags only) ----------
create table if not exists public.catalog_marketplace_profiles (
  tool_id          uuid primary key references public.catalog_tools(id) on delete cascade,
  listing_status   text not null default 'not_listed'
                   check (listing_status in ('not_listed','pending_vendor','listed','suspended')),
  vendor_consent   boolean not null default false,
  trial_available  boolean,
  checkout_enabled boolean not null default false,
  updated_at       timestamptz not null default now(),
  constraint catalog_marketplace_checkout_needs_consent check (not checkout_enabled or vendor_consent)
);

-- ---------- Import batches (rollback anchor) ----------
create table if not exists public.catalog_import_batches (
  id              uuid primary key default gen_random_uuid(),
  source_file     text not null,
  source_sha256   text not null check (source_sha256 ~ '^[a-f0-9]{64}$'),
  row_count       integer not null check (row_count >= 0),
  status          text not null default 'staged' check (status in ('staged','applied','rolled_back','failed')),
  created_at      timestamptz not null default now(),
  applied_at      timestamptz
);
alter table public.catalog_tools
  add constraint catalog_tools_import_batch_fk
  foreign key (import_batch_id) references public.catalog_import_batches(id) on delete set null;

-- ---------- Search support ----------
create index if not exists catalog_tools_name_trgm on public.catalog_tools using gin (name extensions.gin_trgm_ops);
create index if not exists catalog_tools_active on public.catalog_tools(status, verification_status) where deleted_at is null;
create index if not exists catalog_tools_vendor on public.catalog_tools(vendor_id);
create index if not exists catalog_tools_primary_category on public.catalog_tools(primary_category_id);
create index if not exists catalog_tool_categories_category on public.catalog_tool_categories(category_id);
create index if not exists catalog_tool_aliases_alias_trgm on public.catalog_tool_aliases using gin (alias extensions.gin_trgm_ops);
alter table public.catalog_tools add column if not exists search_tsv tsvector
  generated always as (
    setweight(to_tsvector('simple', coalesce(name,'')), 'A') ||
    setweight(to_tsvector('simple', coalesce(short_description,'')), 'B') ||
    setweight(to_tsvector('simple', coalesce(best_for,'')), 'B') ||
    setweight(to_tsvector('simple', coalesce(description,'')), 'C')
  ) stored;
create index if not exists catalog_tools_search_tsv on public.catalog_tools using gin (search_tsv);

-- ---------- Row level security ----------
-- Public (anon/authenticated) may read ONLY active, non-deleted, reference data.
-- All writes are denied to anon/authenticated (no write policies). Writes use the service role.
do $$
declare t text;
begin
  foreach t in array array[
    'catalog_vendors','catalog_categories','catalog_tools','catalog_tool_categories',
    'catalog_tool_aliases','catalog_sources','catalog_pricing_plans','catalog_features',
    'catalog_tool_features','catalog_tool_relations','catalog_integrations','catalog_api_info',
    'catalog_security_facts','catalog_verification_events','catalog_affiliate_programs',
    'catalog_tool_affiliate_links','catalog_marketplace_profiles','catalog_import_batches'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all privileges on table public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Public read policies. Internal tables (verification events, import batches,
-- affiliate programs, tool affiliate links, marketplace profiles) get NO public policy.
create policy catalog_tools_public_read on public.catalog_tools
  for select to anon, authenticated using (status = 'active' and deleted_at is null);
create policy catalog_categories_public_read on public.catalog_categories
  for select to anon, authenticated using (is_active);
create policy catalog_vendors_public_read on public.catalog_vendors
  for select to anon, authenticated using (deleted_at is null);
create policy catalog_tool_categories_public_read on public.catalog_tool_categories
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_tool_aliases_public_read on public.catalog_tool_aliases
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_pricing_public_read on public.catalog_pricing_plans
  for select to anon, authenticated using (price_is_public and exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_sources_public_read on public.catalog_sources
  for select to anon, authenticated using (true);
create policy catalog_features_public_read on public.catalog_features
  for select to anon, authenticated using (true);
create policy catalog_tool_features_public_read on public.catalog_tool_features
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_tool_relations_public_read on public.catalog_tool_relations
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_integrations_public_read on public.catalog_integrations
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_api_info_public_read on public.catalog_api_info
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));
create policy catalog_security_facts_public_read on public.catalog_security_facts
  for select to anon, authenticated using (exists (
    select 1 from public.catalog_tools t where t.id = tool_id and t.status = 'active' and t.deleted_at is null));

-- Grant SELECT only where a policy exists.
grant select on public.catalog_vendors, public.catalog_categories, public.catalog_tools,
  public.catalog_tool_categories, public.catalog_tool_aliases, public.catalog_sources,
  public.catalog_pricing_plans, public.catalog_features, public.catalog_tool_features,
  public.catalog_tool_relations, public.catalog_integrations, public.catalog_api_info,
  public.catalog_security_facts to anon, authenticated;

-- Keep updated_at honest.
create or replace function public.catalog_touch_updated_at() returns trigger
language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;
create trigger catalog_tools_touch before update on public.catalog_tools
  for each row execute function public.catalog_touch_updated_at();
create trigger catalog_categories_touch before update on public.catalog_categories
  for each row execute function public.catalog_touch_updated_at();
create trigger catalog_vendors_touch before update on public.catalog_vendors
  for each row execute function public.catalog_touch_updated_at();
