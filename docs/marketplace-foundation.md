# BENITEZH Marketplace Foundation

## Product decision
BENITEZH will support two seller classes:
- Software companies and authorized vendors.
- Independent creators selling original digital goods (ebooks, templates, spreadsheets, design assets, and similar lawful products).

The marketplace is an addition to the existing global discovery and comparison platform. It must not replace or regress the existing directory, comparison features, chatbot, or newsletter.

## Non-negotiable trust and compliance gates
1. No listing may be published until seller identity and contact details have passed the applicable verification workflow.
2. Sellers must attest that they own or are authorized to distribute every product, asset, trademark, and license they submit.
3. Prohibit pirated, stolen, counterfeit, fraudulent, malware, spyware, credential-theft, illegal, sanctioned, and otherwise restricted goods/services.
4. Require a clear product description, seller identity, total price/currency, license/usage rights, delivery method, refund/cancellation terms, and support contact before checkout.
5. Clearly disclose sponsored placement, affiliate relationships, marketplace fees, and any material ranking influence.
6. Maintain report, takedown, appeal, refund, dispute, and repeat-infringer processes with audit trails.
7. Do not claim a product, seller, security posture, review, or license is verified unless evidence and a dated verification record exist.
8. Do not hold or route customer funds directly until a payment provider and marketplace payout model are selected and compliance reviewed. Prefer a provider designed for marketplace payments and seller onboarding.
9. Collect only necessary personal data; define retention, access controls, deletion, incident response, and cross-border transfer controls before launch.
10. Do not launch transactions in a country until its consumer, privacy, tax, payment, digital-content, and marketplace requirements have been reviewed.

## Initial product areas
- Public marketplace discovery and search.
- Product detail pages with seller identity, price, currency, license, delivery, and policies.
- Seller application and verification queue.
- Seller product submission and moderation.
- Buyer account, order history, and secure digital delivery.
- Cart and checkout through a supported marketplace payment provider.
- Admin console for seller/product review, reports, refunds, disputes, and audit history.

## Proposed core data entities
- profiles: authenticated user identity and role.
- seller_profiles: legal/display identity, jurisdiction, verification state, payout-provider reference.
- products: seller, title, description, category, status, price, currency, product type.
- product_assets: controlled storage keys, file metadata, malware-scan state, delivery permissions.
- product_licenses: license type, permitted use, restrictions, version, evidence.
- orders and order_items: immutable purchase snapshot, totals, tax/fee breakdown, currency, status.
- payment_events: provider event ID, idempotency key, verified signature status, event payload reference.
- payouts: provider payout reference, seller, amount, currency, status.
- refunds and disputes: reason, evidence, status, resolution.
- moderation_cases: reports, reviewer decisions, appeal history.
- audit_events: actor, action, target, timestamp, and minimal change metadata.

## Architecture constraints and sequencing
The repository currently has a static root `index.html` and no root `package.json` was found during initial inspection. Do not introduce a new frontend framework or replace the existing site until the current hosting, API routes, Supabase configuration, and deployment setup have been fully mapped.

Build in gated phases:
1. Repository and runtime audit; map existing API, Supabase tables/RLS, hosting and current user flows.
2. Security and data model design; migrations and automated tests, with least-privilege RLS.
3. Seller onboarding and moderation before any public seller listings.
4. Product catalog and buyer accounts.
5. Payment-provider sandbox integration, webhook signature verification, idempotency, refunds and test payouts.
6. Legal, security, accessibility, and end-to-end QA.
7. Limited pilot in approved jurisdictions; expand only after local requirements are confirmed.

## Release blockers
- No production payment credentials or live payouts in development.
- No live checkout before legal review and payment-provider approval.
- No public seller listings before verification and moderation are operational.
- No deployment to production before regression tests confirm existing features remain intact.
- Preserve the current BENITEZH chatbot and newsletter without modification.
- This document is an engineering and compliance checklist, not legal advice. Qualified local counsel and payment-provider review are required before launch in each jurisdiction.


## Initial live-environment audit (2026-12-02)
Observed through the connected repository and Supabase project; re-check before implementation because these facts can change:
- Repository root contains a static `index.html`; no root `package.json` was found.
- Existing Vercel configuration rewrites the current policy pages and article endpoints; do not replace these routes.
- The Supabase project is healthy, but its only application table in `public` is `public.articles` (379 rows at audit time). No marketplace tables exist.
- The only custom Supabase RLS policies found are on `public.articles`: published rows are publicly readable; writes are reserved for the service-role publisher. Do not weaken this model.
- No Supabase Edge Functions or Storage buckets were found. No marketplace payment provider, seller onboarding, buyer account, order, payout, or digital-delivery integration was found.
- Existing `api/articles.js` uses a webhook secret plus a server-side service-role key for article writes. These credentials must never be reused or exposed for marketplace operations.
- Supabase advisor output included existing performance warnings on the articles table (RLS init plan, duplicate indexes, and multiple permissive SELECT policies). These are pre-existing article-system findings, not marketplace blockers to fix as part of this change.

## Next implementation gate
Before creating marketplace tables or enabling auth/storage:
1. Establish an isolated Supabase development project/branch with a verified cost of zero or obtain explicit cost approval.
2. Confirm current Vercel deployment environment and secrets without revealing secret values.
3. Design and review additive migrations for sellers, products, licenses, moderation, orders, payment events, refunds, disputes, and audit events.
4. Define exact RLS ownership policies and storage bucket policies; never authorize seller/admin roles from user-editable metadata.
5. Select a marketplace-capable payment provider and confirm its supported countries, seller onboarding, payout, tax, refund, and dispute model.
6. Run migration tests, Supabase security advisors, authorization tests, and end-to-end sandbox payment tests before production approval.


## Implementation progress — Phase 1
Created on `feature/marketplace-foundation`:
- `marketplace/index.html`: responsive public preview, category filters, and search. Clearly states that no live offers, seller registration, purchases, or payments are available.
- `supabase/migrations/20261202090000_marketplace_foundation.sql`: additive schema for seller applications, products, license metadata, private asset metadata, reports, moderation events, and a restricted admin membership table. Includes RLS and a public seller view that exposes only non-sensitive vendor fields.
- `api/marketplace/seller-application.js`: authenticates the caller against Supabase Auth and inserts using the caller's JWT, not the service-role key.
- `api/marketplace/products.js`: public catalog endpoint restricted to approved and active products and verified public seller data.
- Contract tests and a GitHub Actions workflow for the marketplace preview, schema, and API security boundaries.

Validation:
- GitHub Actions Marketplace contract tests passed on 2026-12-02.
- Existing BENITEZH regression workflows were still running at the time of this update.
- The Supabase migration remains un-applied. No isolated Supabase development branch has been created because it may incur additional compute charges and no cost approval has been provided.
- Seller application endpoint and catalog endpoint are prepared but are not operational until the migration is applied in an isolated environment and the required account/auth setup is verified.
- No private file uploads, malware scanning, checkout, payment events, orders, payouts, or digital delivery have been implemented yet.


## Free development and verification path
To avoid a paid Supabase development branch, the repository now runs database integration checks against a disposable PostgreSQL service inside GitHub Actions:
- The CI job creates a temporary PostgreSQL database and minimal Supabase Auth-compatible test primitives.
- It applies the marketplace migration only to that disposable CI database.
- It checks public catalog visibility, seller privacy, seller verification privileges, moderation privileges, and verified/unverified seller product creation.
- The CI database is ephemeral and is not connected to the production Supabase project.
- This avoids creating a billable Supabase branch or changing production data.

Validation result: the disposable PostgreSQL integration job completed successfully in GitHub Actions run #11. The migration applied cleanly to the temporary database and the RLS/ownership assertions passed. This test database was created only inside the CI runner and was not connected to production Supabase.


## Seller Center preview
A responsive Seller Center workspace is now included at `marketplace/seller-center.html` and linked from the marketplace preview. It demonstrates:
- Overview and illustrative listing counts.
- Product list search and status filtering.
- A listing-information form requiring a product page, clear description, license, rights attestation, and refund/support policy.
- Seller profile and verification-state guidance.
- Seller standards and safety information.

This is intentionally a local-only demo: created listings exist only in page memory and reset on reload. It does not accept seller credentials or identity documents, call the backend, upload files, or submit real products. It is not a live seller dashboard. Live integration remains blocked until the migration is deployed to a safe environment and the authentication, seller-account, and product-draft APIs are exercised end to end.


## Implementation progress — Phase 2 seller API foundation
Added to the draft PR:
- `api/marketplace/seller-products.js`: authenticated seller listing read and draft creation. It validates the Supabase user session, requires a verified seller before creation, requires an official HTTPS product page, license/usage summary, price/currency, delivery/support/refund details, and rights attestation. New products are always created as inactive drafts.
- `api/marketplace/submit-product.js`: authenticated transition from an eligible seller-owned draft/rejected product to `pending_review`. Database RLS remains the ownership enforcement boundary; sellers cannot approve, publish, activate, or verify products.
- The product schema now requires `official_website_url`, and the public catalog includes that URL so a future listing UI can always offer a separate official-website destination.
- Added contract tests and expanded the disposable PostgreSQL integration test for the seller submission boundary.

Security boundaries:
- Marketplace API requests use the signed-in user's Supabase JWT and the public anon/publishable key. No service-role credential is used.
- Seller product writes are subject to RLS and column-level grants. Sellers can submit their own eligible listings for moderation, but cannot self-approve or activate them.
- The public endpoint continues to return only approved, active products and verified public seller details.
- No live Supabase migration, production deployment, authentication UI, file upload, checkout, payment, order, or payout has been enabled.

Validation status — latest verified revision:
- Marketplace Node contract tests: passed in GitHub Actions run #57.
- Disposable PostgreSQL migration and RLS/ownership integration: passed in run #57, including seller draft creation, submission to pending review, and denial of seller self-approval.
- BENITEZH regression tests: passed in run #298.
- Zevara source regression tests: passed in run #589.
- The migration was applied only to the temporary PostgreSQL database inside the GitHub Actions runner.
- The production Supabase project remains untouched.


## Isolated staging authentication and Seller Center connection
The Seller Center now contains an opt-in staging sign-in and seller onboarding flow. It stays in demo-only mode unless the dedicated staging environment is configured.

Required environment variables for a separate staging deployment:
- `MARKETPLACE_STAGE=staging`
- `MARKETPLACE_SUPABASE_URL=https://<dedicated-staging-project>.supabase.co`
- `MARKETPLACE_PUBLISHABLE_KEY=sb_publishable_...` (or a legacy anon JWT whose role claim is `anon`)

Safety rules:
- Seller APIs switch to the dedicated staging URL/key only when `MARKETPLACE_STAGE=staging`.
- The staging config endpoint never falls back to `SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_URL`.
- The staging config endpoint refuses to return a URL that matches the configured production Supabase URL.
- It refuses Supabase secret keys and legacy JWT keys with a `service_role` claim.
- Browser authentication uses the pinned Supabase JS SDK and sends only the signed-in user's access token to same-origin marketplace APIs.
- Seller application GET returns only safe profile fields; private legal name and contact details are not returned by that endpoint.
- Product creation remains draft-only; submission changes status to pending review; sellers cannot self-approve or publish.
- If staging variables are absent, the page remains local demo-only and the staging auth panel reports that it is disabled.

Staging is not yet switched on in Vercel and no separate remote Supabase staging project has been created. This avoids creating a potentially billable project or accidentally writing test accounts into production. The isolated PostgreSQL and API runtime checks run in GitHub Actions without using production credentials. To activate browser-based staging later, first provision/identify a dedicated staging Supabase project and confirm its exact cost/plan; then set the three staging-only variables in a non-production Vercel environment. Do not set them to the production project.


Latest staging-auth verification (2026-12-02):
- Marketplace contract tests passed on commit `564f2124adfcb90cacabb65f2d5b19c04e1e0065`, including API runtime tests for Bearer-token handling, seller profile reads, staging URL routing, config gating, and browser-script syntax.
- Disposable PostgreSQL migration and RLS/ownership integration passed on the same commit.
- BENITEZH regression tests passed (run #317).
- Zevara source regression tests passed (run #608).
- A prior intermediate run caught a malformed Bearer-token regular expression in seller profile retrieval; it was corrected and the subsequent marketplace contract run passed.
- Vercel still reports the Free plan deployment rate limit. No deployment was attempted after the rate-limit response.
