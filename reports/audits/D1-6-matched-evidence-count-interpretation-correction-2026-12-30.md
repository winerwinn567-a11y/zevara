# Correction — interpretation of D1.6 matched-evidence counts

Date: 2026-12-30
Applies to: `D1-6-post-batch-008A-full-catalog-audit-result-2026-12-30.md`

The queue summary field `profileEvidenceMatchedPendingIndependentReviewCount: 35` means **35 profiles have all their candidate signals matched to existing profile evidence and are ready for independent review**, not that only 35 profiles have any matched evidence.

Recounting the actual 1,250 queue items:
- 524 profiles have at least one signal matched to profile evidence.
- Those profiles contain 2,081 matched signals in total.
- 35 profiles have all their listed signals matched (zero unmatched signals) and have `nextAction: independent_review_profile_evidence`.
- 702 profiles still have candidate signals requiring review (per summary); 4,209 signals are unmatched overall.

This distinction matters: the 35 fully matched profiles are a practical independent-review cohort; the 524 partially or fully matched profiles are the wider evidence-matched population. No profile has been promoted to verified by this recount.
