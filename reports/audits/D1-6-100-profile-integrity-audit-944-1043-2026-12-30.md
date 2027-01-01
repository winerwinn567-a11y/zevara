# D1.6 100-profile integrity audit — catalog IDs 944–1043

Date: 2026-12-30
Source: existing branch profile records and the full-catalog pricing evidence review queue.

## Coverage
- 100/100 requested catalog IDs found exactly once.
- 12 existing profile JSON files inspected.
- 167 existing evidence entries inspected.
- 63 profiles have candidate signals, totaling 429 candidate signals.
- 100/100 profiles remain `in_progress`.

## Integrity results
- 0 duplicate catalog IDs.
- 0 duplicate evidence IDs.
- 0 dangling plan-to-evidence references.
- 0 incomplete evidence records (URL, checked date and support text present).
- 0 priced plans missing currency or billing interval.
- 0 queue/profile mismatches across pricing model, free plan, free trial, starting price, currency and billing interval (null and `unknown` treated as equivalent).
- No profile data changes were necessary.

## Scope boundary
This is an integrity and internal consistency pass, not independent confirmation of the 429 candidate signals. Existing claims remain unverified until checked against the vendor-owned source by a reviewer. No external pages were recaptured, no profile was promoted to verified, and no Main merge or Production deployment was made.
