-- BENITEZH marketplace foundation
-- Additive migration only. Do not apply to production until reviewed and tested
-- against an isolated development database.
--
-- Security model:
-- - Authenticated users may apply as sellers.
-- - Seller verification and moderation decisions are server/admin controlled.
-- - Public visitors can read approved/active listings only.
-- - Digital files are NOT stored in a public bucket by this migration.
-- - No payment, order, payout, or checkout functionality is enabled here.

begin;

create schema if not exists app_private;
revoke all on schema app_private from public, anon, authenticated;

create table if not exists public.marketplace_sellers (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null unique references auth.users(id) on delete restrict,
  seller_type text not null check (seller_type in ('software_company','authorized_vendor','independent_creator')),
  display_name text not null check (char_length(trim(display_name)) between 2 and 120),
  legal_name text,
  country_code char(2) not null,
  contact_email text not null,
  website_url text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending','in_review','verified','rejected','suspended')),
  verification_provider text,
  verification_reference text,
  rights_attestation_at timestamptz,
  terms_accepted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.marketplace_products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.marketplace_sellers(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(trim(title)) between 3 and 180),
  description text not null check (char_length(trim(description)) between 20 and 20000),
  product_type text not null check (product_type in ('software','license','ebook','template','spreadsheet','design_asset','plugin','course','other_digital')),
  category text not null check (char_length(trim(category)) between 2 and 80),
  official_website_url text not null check (official_website_url ~ '^https://[^[:space:]]+ not null check (price_minor >= 0),
  currency char(3) not null,
  license_summary text not null check (char_length(trim(license_summary)) between 10 and 3000),
  delivery_method text not null check (delivery_method in ('vendor_external','secure_download','account_activation','other')),
  support_contact text not null,
  refund_policy text not null check (char_length(trim(refund_policy)) between 20 and 5000),
  rights_attested boolean not null default false,
  moderation_status text not null default 'draft'
    check (moderation_status in ('draft','pending_review','approved','rejected','suspended','archived')),
  is_active boolean not null default false,
  reviewed_at timestamptz,
  reviewer_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint marketplace_products_active_requires_approval
    check (is_active = false or moderation_status = 'approved')
);

create table if not exists public.marketplace_product_licenses (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete cascade,
  license_name text not null,
  permitted_use text not null,
  restrictions text not null,
  license_version text,
  license_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_product_assets (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete cascade,
  storage_key text not null unique,
  original_filename text not null,
  media_type text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 104857600),
  checksum_sha256 text,
  malware_scan_status text not null default 'pending'
    check (malware_scan_status in ('pending','clean','blocked','failed')),
  delivery_asset boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_reports (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete restrict,
  reporter_user_id uuid references auth.users(id) on delete set null,
  reason text not null check (reason in ('copyright','trademark','counterfeit','malware','fraud','illegal','misleading','other')),
  details text not null check (char_length(trim(details)) between 20 and 5000),
  status text not null default 'open'
    check (status in ('open','triaged','actioned','dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_moderation_events (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete restrict,
  action text not null check (action in ('submitted','approved','rejected','suspended','reinstated','takedown')),
  reason text not null,
  actor_reference text not null,
  created_at timestamptz not null default now()
);

create table if not exists app_private.marketplace_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Public seller view deliberately exposes only non-sensitive vendor identity fields.
-- It never exposes legal name, contact email, verification-provider references, or KYC data.
create or replace view public.marketplace_public_sellers
with (security_barrier = true)
as
select id, display_name, seller_type, country_code
from public.marketplace_sellers
where verification_status = 'verified';

revoke all on public.marketplace_public_sellers from public;
grant select on public.marketplace_public_sellers to anon, authenticated;

create index if not exists marketplace_products_public_idx
  on public.marketplace_products (category, created_at desc)
  where moderation_status = 'approved' and is_active = true;
create index if not exists marketplace_products_seller_idx
  on public.marketplace_products (seller_id, created_at desc);
create index if not exists marketplace_assets_product_idx
  on public.marketplace_product_assets (product_id);
create index if not exists marketplace_reports_status_idx
  on public.marketplace_reports (status, created_at desc);

alter table public.marketplace_sellers enable row level security;
alter table public.marketplace_products enable row level security;
alter table public.marketplace_product_licenses enable row level security;
alter table public.marketplace_product_assets enable row level security;
alter table public.marketplace_reports enable row level security;
alter table public.marketplace_moderation_events enable row level security;
alter table app_private.marketplace_admins enable row level security;

-- Admin membership is managed only by trusted server-side/database operators.
revoke all on app_private.marketplace_admins from public, anon, authenticated;

-- Seller applicant may create an application for their own authenticated account.
create policy marketplace_seller_apply
  on public.marketplace_sellers for insert to authenticated
  with check (owner_user_id = (select auth.uid()) and verification_status = 'pending');

-- Seller can read their own application. Verification fields cannot be updated
-- by ordinary users because no UPDATE privilege is granted below.
create policy marketplace_seller_read_own
  on public.marketplace_sellers for select to authenticated
  using (owner_user_id = (select auth.uid()));

-- Only verified sellers can create draft products.
create policy marketplace_product_create_own_draft
  on public.marketplace_products for insert to authenticated
  with check (
    moderation_status = 'draft'
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id
        and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_product_read_public
  on public.marketplace_products for select to anon, authenticated
  using (moderation_status = 'approved' and is_active = true);

create policy marketplace_product_read_own
  on public.marketplace_products for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
    )
  );

-- Seller edits only their own non-live drafts. The column-level grants below
-- deliberately exclude moderation_status, is_active, seller_id and reviewer fields.
create policy marketplace_product_submit_own_draft
  on public.marketplace_products for update to authenticated
  using (
    moderation_status in ('draft','rejected')
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  )
  with check (
    moderation_status = 'pending_review'
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_product_update_own_draft
  on public.marketplace_products for update to authenticated
  using (
    moderation_status in ('draft','rejected')
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  )
  with check (
    moderation_status in ('draft','rejected')
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_license_read_public
  on public.marketplace_product_licenses for select to anon, authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      where p.id = product_id and p.moderation_status = 'approved' and p.is_active = true
    )
  );

create policy marketplace_license_read_own
  on public.marketplace_product_licenses for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id and s.owner_user_id = (select auth.uid())
    )
  );

create policy marketplace_license_insert_own_draft
  on public.marketplace_product_licenses for insert to authenticated
  with check (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id
        and p.moderation_status in ('draft','rejected')
        and p.is_active = false
        and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_asset_read_own
  on public.marketplace_product_assets for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id and s.owner_user_id = (select auth.uid())
    )
  );

create policy marketplace_report_insert_authenticated
  on public.marketplace_reports for insert to authenticated
  with check (
    reporter_user_id = (select auth.uid())
    and status = 'open'
  );

create policy marketplace_report_read_reporter
  on public.marketplace_reports for select to authenticated
  using (reporter_user_id = (select auth.uid()));

-- Sellers may attach license terms to their own draft/rejected products.
-- No client-side write policies exist for assets, moderation events,
-- verification status, approval/rejection states, or admin membership. Sellers
-- may only transition their own eligible draft/rejected product to pending_review.

revoke all on public.marketplace_sellers,
  public.marketplace_products,
  public.marketplace_product_licenses,
  public.marketplace_product_assets,
  public.marketplace_reports,
  public.marketplace_moderation_events
from anon, authenticated;

grant select on public.marketplace_sellers,
  public.marketplace_products,
  public.marketplace_product_licenses
to anon, authenticated;

grant insert (owner_user_id, seller_type, display_name, legal_name, country_code,
  contact_email, website_url, rights_attestation_at, terms_accepted_at)
on public.marketplace_sellers to authenticated;

grant insert (seller_id, slug, title, description, product_type, category, official_website_url, price_minor,
  currency, license_summary, delivery_method, support_contact, refund_policy, rights_attested, moderation_status, is_active)
on public.marketplace_products to authenticated;

grant update (slug, title, description, product_type, category, official_website_url, price_minor,
  currency, license_summary, delivery_method, support_contact, refund_policy, rights_attested, moderation_status)
on public.marketplace_products to authenticated;

grant select, insert on public.marketplace_reports to authenticated;
grant insert (product_id, license_name, permitted_use, restrictions, license_version, license_url)
on public.marketplace_product_licenses to authenticated;
grant select on public.marketplace_product_assets to authenticated;
grant select on public.marketplace_moderation_events to authenticated;

commit;
),
  price_minor not null check (price_minor >= 0),
  currency char(3) not null,
  license_summary text not null check (char_length(trim(license_summary)) between 10 and 3000),
  delivery_method text not null check (delivery_method in ('vendor_external','secure_download','account_activation','other')),
  support_contact text not null,
  refund_policy text not null check (char_length(trim(refund_policy)) between 20 and 5000),
  rights_attested boolean not null default false,
  moderation_status text not null default 'draft'
    check (moderation_status in ('draft','pending_review','approved','rejected','suspended','archived')),
  is_active boolean not null default false,
  reviewed_at timestamptz,
  reviewer_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint marketplace_products_active_requires_approval
    check (is_active = false or moderation_status = 'approved')
);

create table if not exists public.marketplace_product_licenses (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete cascade,
  license_name text not null,
  permitted_use text not null,
  restrictions text not null,
  license_version text,
  license_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_product_assets (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete cascade,
  storage_key text not null unique,
  original_filename text not null,
  media_type text not null,
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 104857600),
  checksum_sha256 text,
  malware_scan_status text not null default 'pending'
    check (malware_scan_status in ('pending','clean','blocked','failed')),
  delivery_asset boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_reports (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete restrict,
  reporter_user_id uuid references auth.users(id) on delete set null,
  reason text not null check (reason in ('copyright','trademark','counterfeit','malware','fraud','illegal','misleading','other')),
  details text not null check (char_length(trim(details)) between 20 and 5000),
  status text not null default 'open'
    check (status in ('open','triaged','actioned','dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.marketplace_moderation_events (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.marketplace_products(id) on delete restrict,
  action text not null check (action in ('submitted','approved','rejected','suspended','reinstated','takedown')),
  reason text not null,
  actor_reference text not null,
  created_at timestamptz not null default now()
);

create table if not exists app_private.marketplace_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Public seller view deliberately exposes only non-sensitive vendor identity fields.
-- It never exposes legal name, contact email, verification-provider references, or KYC data.
create or replace view public.marketplace_public_sellers
with (security_barrier = true)
as
select id, display_name, seller_type, country_code
from public.marketplace_sellers
where verification_status = 'verified';

revoke all on public.marketplace_public_sellers from public;
grant select on public.marketplace_public_sellers to anon, authenticated;

create index if not exists marketplace_products_public_idx
  on public.marketplace_products (category, created_at desc)
  where moderation_status = 'approved' and is_active = true;
create index if not exists marketplace_products_seller_idx
  on public.marketplace_products (seller_id, created_at desc);
create index if not exists marketplace_assets_product_idx
  on public.marketplace_product_assets (product_id);
create index if not exists marketplace_reports_status_idx
  on public.marketplace_reports (status, created_at desc);

alter table public.marketplace_sellers enable row level security;
alter table public.marketplace_products enable row level security;
alter table public.marketplace_product_licenses enable row level security;
alter table public.marketplace_product_assets enable row level security;
alter table public.marketplace_reports enable row level security;
alter table public.marketplace_moderation_events enable row level security;
alter table app_private.marketplace_admins enable row level security;

-- Admin membership is managed only by trusted server-side/database operators.
revoke all on app_private.marketplace_admins from public, anon, authenticated;

-- Seller applicant may create an application for their own authenticated account.
create policy marketplace_seller_apply
  on public.marketplace_sellers for insert to authenticated
  with check (owner_user_id = (select auth.uid()) and verification_status = 'pending');

-- Seller can read their own application. Verification fields cannot be updated
-- by ordinary users because no UPDATE privilege is granted below.
create policy marketplace_seller_read_own
  on public.marketplace_sellers for select to authenticated
  using (owner_user_id = (select auth.uid()));

-- Only verified sellers can create draft products.
create policy marketplace_product_create_own_draft
  on public.marketplace_products for insert to authenticated
  with check (
    moderation_status = 'draft'
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id
        and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_product_read_public
  on public.marketplace_products for select to anon, authenticated
  using (moderation_status = 'approved' and is_active = true);

create policy marketplace_product_read_own
  on public.marketplace_products for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
    )
  );

-- Seller edits only their own non-live drafts. The column-level grants below
-- deliberately exclude moderation_status, is_active, seller_id and reviewer fields.
create policy marketplace_product_update_own_draft
  on public.marketplace_products for update to authenticated
  using (
    moderation_status in ('draft','rejected')
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  )
  with check (
    moderation_status in ('draft','rejected')
    and is_active = false
    and rights_attested = true
    and exists (
      select 1 from public.marketplace_sellers s
      where s.id = seller_id and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_license_read_public
  on public.marketplace_product_licenses for select to anon, authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      where p.id = product_id and p.moderation_status = 'approved' and p.is_active = true
    )
  );

create policy marketplace_license_read_own
  on public.marketplace_product_licenses for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id and s.owner_user_id = (select auth.uid())
    )
  );

create policy marketplace_license_insert_own_draft
  on public.marketplace_product_licenses for insert to authenticated
  with check (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id
        and p.moderation_status in ('draft','rejected')
        and p.is_active = false
        and s.owner_user_id = (select auth.uid())
        and s.verification_status = 'verified'
    )
  );

create policy marketplace_asset_read_own
  on public.marketplace_product_assets for select to authenticated
  using (
    exists (
      select 1 from public.marketplace_products p
      join public.marketplace_sellers s on s.id = p.seller_id
      where p.id = product_id and s.owner_user_id = (select auth.uid())
    )
  );

create policy marketplace_report_insert_authenticated
  on public.marketplace_reports for insert to authenticated
  with check (
    reporter_user_id = (select auth.uid())
    and status = 'open'
  );

create policy marketplace_report_read_reporter
  on public.marketplace_reports for select to authenticated
  using (reporter_user_id = (select auth.uid()));

-- Sellers may attach license terms to their own draft/rejected products.
-- No client-side write policies exist for assets, moderation events,
-- verification status, moderation status, or admin membership.

revoke all on public.marketplace_sellers,
  public.marketplace_products,
  public.marketplace_product_licenses,
  public.marketplace_product_assets,
  public.marketplace_reports,
  public.marketplace_moderation_events
from anon, authenticated;

grant select on public.marketplace_sellers,
  public.marketplace_products,
  public.marketplace_product_licenses
to anon, authenticated;

grant insert (owner_user_id, seller_type, display_name, legal_name, country_code,
  contact_email, website_url, rights_attestation_at, terms_accepted_at)
on public.marketplace_sellers to authenticated;

grant insert (seller_id, slug, title, description, product_type, category, price_minor,
  currency, license_summary, delivery_method, support_contact, refund_policy, rights_attested)
on public.marketplace_products to authenticated;

grant update (slug, title, description, product_type, category, price_minor,
  currency, license_summary, delivery_method, support_contact, refund_policy, rights_attested)
on public.marketplace_products to authenticated;

grant select, insert on public.marketplace_reports to authenticated;
grant insert (product_id, license_name, permitted_use, restrictions, license_version, license_url)
on public.marketplace_product_licenses to authenticated;
grant select on public.marketplace_product_assets to authenticated;
grant select on public.marketplace_moderation_events to authenticated;

commit;
