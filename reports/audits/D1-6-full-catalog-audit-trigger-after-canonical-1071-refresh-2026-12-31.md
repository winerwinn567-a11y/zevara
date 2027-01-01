# D1.6 exact-head audit trigger — canonical Saleor refresh

Run Catalog foundation tests, BENITEZH regression tests, Zevara source regression tests, full-catalog official-source reachability audit and pricing-evidence review-queue build against the exact current branch head after Saleor (ID 1071) was refreshed in its existing canonical profile manifest.

The 1066–1075 manifest has been reconciled to avoid duplicate IDs 1069 and 1071; both canonical records remain in D1-6-pricing-profiles-101-120.json. Invoice Ninja (1069) was independently refreshed by an existing concurrent source pass; Saleor (1071) was refreshed in place here.

Persist audit/queue artifacts only to d1-6-audit-reports. Keep every profile in_progress pending independent claim review. Do not merge Main or deploy Production.
