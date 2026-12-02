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
