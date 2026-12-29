# D1.6 100-profile integrity audit — catalog IDs 1044–1143

Date: 2026-12-30
Source: existing branch profile records and the refreshed full-catalog queue on `d1-6-audit-reports`.

## Coverage

- 100/100 requested catalog IDs found exactly once.
- 16 existing profile JSON files inspected.
- 213 existing evidence entries inspected.
- 72 profiles have candidate signals, totaling 649 signals in the refreshed queue.
- 99 profiles remain `in_progress`; Height (ID 1057) is explicitly marked `discontinued` in its existing profile and was not reclassified.
- No recapture was performed and no new vendor pricing claims were introduced.

## Integrity results

- 0 duplicate catalog IDs in the selected range.
- 0 duplicate evidence IDs.
- 0 dangling plan-to-evidence references.
- 0 incomplete evidence records (missing URL, checked date or support text).
- 0 priced plans missing currency or billing interval.
- 0 mismatches between queue and profile pricing values across pricing model, free plan, free trial, starting price, currency and billing interval (treating `unknown` and null as equivalent).
- No profile data changes were necessary.

## Scope boundary

This is a profile integrity and queue consistency pass, not independent confirmation of all 649 candidate signals. Existing claims remain unverified until a reviewer checks each claim against the relevant vendor-owned source. No profile was promoted to verified, and no Main merge or Production deployment was made.
