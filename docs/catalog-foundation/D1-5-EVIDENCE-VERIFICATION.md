# D1.5 — Evidence & Verification Quality Gates

Date: 2026-12-12
Status: Completed; merged to Main in PR #172 on 2026-12-12. Post-merge tests passed and the Production deployment is READY.
Base: Main after D1.4 merge `901244c61057fecb03226aef41cf2bba8a61fd20`.

## Objective

Connect each enriched profile fact to dated evidence and keep factual verification separate from the mere presence of a URL, a source label, or a completed structural check.

## Implemented

- `features/profile-evidence-audit.js`: read-only audit for profile evidence metadata and field-level `evidenceRefs`.
- `scripts/audit-profile-evidence.js`: reproducible CLI. Use `node scripts/audit-profile-evidence.js --today=YYYY-MM-DD` for a deterministic audit date; add `--require-catalog-coverage` to fail unless every catalog ID has a corresponding profile; without the date flag it uses the current UTC date.
- The audit now reports total/unique catalog IDs, profiles covered, missing profile IDs, and catalog coverage percentage, so the 59-profile sample cannot be mistaken for completion of the 1,250-tool catalog.
- `tests/profile-evidence-audit.test.js`: fixtures for invalid/future dates, duplicate evidence IDs, stale pricing evidence, source-level mismatch, pricing/source mismatch, affiliate approval requirements, human review metadata, read-only behavior, all 59 profile batches, and the CLI.
- Existing Evidence Graph, Source Verification, Source Snapshot Lab, and Human Review Queue remain the underlying human-review workflows; this audit does not replace or falsely claim automated source authentication.

## Verification rules

1. Evidence URLs must be absolute HTTPS URLs (the D1.4 profile schema validates the URL format).
2. Evidence IDs must be unique within each profile, and every field-level `evidenceRefs` entry must resolve inside that same profile.
3. Evidence `checkedAt` must be a real calendar date and cannot be in the future.
4. Official-source types must use the `primary` evidence level; independent reviews/platforms use `independent`; hands-on tests use `observed`; vendor confirmation uses `vendor_supplied`. Mismatches are review warnings, not automatic corrections.
5. Pricing evidence has a 30-day review window; independent/vendor/observed sources have a 90-day window; other official evidence defaults to 180 days. Stale evidence is a warning and remains in the human review queue.
6. A profile with `pricing.status=current` must include a matching `official_pricing_page` evidence URL and the same `checkedAt` date. URL matching normalizes trailing slashes and removes fragments, but retains query strings.
7. An approved affiliate record must include an HTTPS approved tracking destination, a valid approval date, and an explicit disclosure requirement.
8. A profile cannot enter `reviewed` without a valid review date and a named human reviewer.

## Current source-batch snapshot

- The catalog contains 1,250 unique tool IDs; the nine enrichment batches currently cover 59 IDs (4.72%), leaving 1,191 profiles missing.
- 59 profile drafts across nine enrichment batches.
- All 59 remain `in_progress`; zero profiles are promoted to verified.
- 79 evidence records: 70 official pricing pages, 3 official product pages, and 6 official documentation sources.
- 38 profiles declare pricing status `current`; all 38 match an official pricing evidence URL and checked date after URL normalization.
- 21 profiles declare `requires_confirmation`; any numeric starting price in those profiles is explicitly flagged as not publishable as current pricing.
- All 59 profiles have at least one evidence record; the full audit test requires zero structural errors and 100% matching evidence for profiles marked current pricing.

## Boundaries and limitations

- This is a structural metadata/freshness audit, not a live web fetch or vendor authentication.
- It does not prove that a cited page contains the stated fact, independently confirm a price, infer vendor ownership from a URL, or calculate a truth/confidence score.
- A matching official pricing URL and date are necessary structural evidence, not proof that the price remains current on the vendor website.
- Warnings are not silently repaired. Human reviewers must reopen sources and decide whether a claim is supported, contradicted, insufficient, outdated, or opinion.
- `features/catalog.json` remains the public runtime source of truth. No catalog rows, Supabase tables, migrations, Production data, or public UI are changed by D1.5.

## Acceptance

- [x] Profile-level evidence IDs and field-level references are checked.
- [x] Checked dates, future dates, source classifications, and freshness are audited.
- [x] Current pricing requires an exact official pricing evidence/date match.
- [x] Affiliate approval and human-review metadata gates are enforced.
- [x] Read-only behavior is covered by tests.
- [x] The full 59-profile batch audit and CLI are covered by tests.
- [x] Catalog-wide profile coverage and an explicit strict completeness gate are covered by tests.
- [x] Fresh GitHub Actions CI passes on the final PR head (510/510 catalog tests, 510/510 BENITEZH regression tests, 573/573 Zevara source regression tests).
- [x] PR #172 is merged to Main; post-merge tests pass (510/510 and 573/573). Production deployment is READY.
