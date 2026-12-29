# D1.6 — 100-profile integrity audit (IDs 644–743)

Date: 2026-12-30
Branch: `work/d1-6-missing-profiles-160-170-20261219`

## Scope
- Audited the 100 catalog IDs 644–743 against the persisted D1.6 review queue.
- Read 15 existing enrichment JSON files; 126 records were present in those files, of which 100 fell inside this exact audit scope.
- Queue coverage: 100/100 IDs have a profileBatch mapping; 328 candidate signals are associated with the 100 IDs.

## Integrity checks
- 100 unique catalog IDs; 0 duplicate IDs in the audited scope.
- 0 duplicate evidence IDs across the 100 profiles.
- 0 dangling plan evidence references.
- 0 incomplete evidence records (missing ID, URL, checkedAt, or sourceType).
- 0 priced plans missing either an explicit currency code or billing interval.
- All 100 profiles remain `in_progress`; none was promoted to verified.

## Disposition
- No profile data was changed: the checks found no structural integrity defect in this cohort.
- This audit is a structural consistency check, not independent validation that every vendor claim is current, complete, or correctly interpreted.
- Candidate signals and matched evidence remain pending claim-level review. In particular, the queue's matched-signal status must not be treated as verification.

## Next step
Continue with claim-level review of existing evidence and resolve the remaining source-context candidates. Do not spend credits or repeat captures while Firecrawl balance is zero. Do not merge PR #208 or deploy Production based on this integrity pass.
