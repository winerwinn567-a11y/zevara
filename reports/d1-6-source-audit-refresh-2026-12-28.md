# D1.6 Post-reconciliation source audit refresh

Requested: 2026-12-28 UTC.

This refresh is required because the 2026-12-28 official-source audit queue was generated before the latest profile-level reconciliation. The following work has since been applied on the D1.6 working branch:

- Rechecked 15 named pricing profiles against current official pricing pages; 13 moved to `current`, while ActiveCampaign and Mailchimp remain `requires_confirmation` because pricing depends on contact tiers.
- Reconciled the 100-profile review batch for catalog IDs 666–765. Profiles with current official page evidence were refreshed; 18 records were intentionally held because the official page was unavailable, the page did not expose pricing, or a source conflict remained.
- Rechecked the 100-profile review batch for catalog IDs 766–865. Official page text snapshots were matched against current plan names and price/quote claims where possible; unresolved currency, product-page mismatch, conflicting price, and unavailable-page cases remain held.
- All profile review states remain in progress. No profile was promoted to Verified.

Run the full official-source audit and rebuild the per-tool pricing evidence review queue against the latest working branch so the dedicated `d1-6-audit-reports` branch reflects these reconciliations. Do not merge PRs, change Main, write to Supabase, or deploy Production.
