# D1.6 official-source review summary — IDs 811–910 (2026-12-30)

## Outcome

- **100 existing profiles reviewed and refreshed in place** across IDs 811–910.
- No catalog IDs or profile drafts were created.
- No profile was promoted to `verified`; all remain `in_progress` pending independent human review, full profile QA and release gate.
- Source-only claims were not converted into numeric prices when the official page did not disclose an ISO currency, a universal rate or a current public amount.
- PR #208 remains Draft/open/unmerged. No Main merge or Production deployment.

## Cohort reports

1. [811–820](D1-6-official-source-findings-811-820-2026-12-30.md)
2. [821–830](D1-6-official-source-findings-821-830-2026-12-30.md)
3. [831–840](D1-6-official-source-findings-831-840-2026-12-30.md)
4. [841–850](D1-6-official-source-findings-841-850-2026-12-30.md)
5. [851–860](D1-6-official-source-findings-851-860-2026-12-30.md)
6. [861–870](D1-6-official-source-findings-861-870-2026-12-30.md)
7. [871–880](D1-6-official-source-findings-871-880-2026-12-30.md)
8. [881–890](D1-6-official-source-findings-881-890-2026-12-30.md)
9. [891–900](D1-6-official-source-findings-891-900-2026-12-30.md)
10. [901–910](D1-6-official-source-findings-901-910-2026-12-30.md)

## Cross-cohort integrity repairs

- **Coupa ID 801:** the older, richer profile in `pricing-2026-12-official-source-181-190-801-001.json` was retained. AWS Marketplace evidence from the duplicate draft was merged into it; the duplicate in `pricing-2026-12-official-source-796-805-001.json` was removed. This corrected a full-catalog duplicate-profile error without discarding the earlier detailed profile.
- **Autodesk Forma ID 725:** current pricing page and dated official evidence were aligned to the canonical Site Design purchase URL; the separate Buildings bundle remains distinct.
- **Sezzle ID 820:** evidence URL and pricingPageUrl were aligned to the exact canonical official URL.
- **Safeguard Global ID 859:** malformed evidence object corrected to the proper supports-array/notes-string structure.
- **CloudPay ID 871:** current pricing source type aligned to official pricing page.
- **Okendo ID 880:** unsupported `mixed` billing interval replaced with supported custom interval.
- **Rebuy ID 890:** duplicate evidence reference removed; **Forethought ID 894:** trial type corrected to supported contact-sales value.
- **Bókun ID 844 / Growave ID 891:** free-plan zero amounts were not normalized into a currency when the source did not state ISO currency.
- Conflicting official-source captures remain explicitly `requires_confirmation` (including Worldpay 815, SiteMinder 850, REVIEWS.io 876); no single value was guessed.

## CI evidence

All checks passed on data/profile commit `ec78ba6faf5876cd207bdf5534e842e876c0e11e`:

| Workflow | Result |
|---|---:|
| Catalog foundation tests | PASS — 560/560 |
| BENITEZH regression tests | PASS — 560/560 |
| Zevara source regression tests | PASS — 623/623 |
| Full 1,250-profile schema/audit and duplicate checks | PASS |

The later PR head `1a30ebecebd616342b5e848b087826e5b313fa21` adds only the report for IDs 901–910; it does not change profile data or code.

## Branch and deployment state

- PR #208: Draft/open/unmerged; branch `work/d1-6-missing-profiles-160-170-20261219`.
- PR #209 remains a separate Draft PR; neither PR was merged.
- GitHub Main: `9350088f90df8fa3f533be63171f7cb2f4247045`.
- Vercel Production latest READY: `92c2af33298c07dbe1b366b46ff462e90360e17e`, which is older than Main. No Production deployment was triggered.
- No Vercel Preview was returned for data head `ec78ba6`; no Preview success is claimed.

## Next

Continue with IDs 911–920 only after reconciling each ID against `features/catalog.json` and every existing enrichment manifest. Keep 100-ID batches as the working target where evidence and CI capacity allow. Do not repeat 811–910.
