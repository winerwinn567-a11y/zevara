# D1.6 evidence-reference cross-check — catalog IDs 1–100 (corrected)

Checked: 2026-12-30  
Queue snapshot: `d1-6-audit-reports/reports/d1-6-pricing-evidence-review-queue.json`  
Queue generatedAt: `2026-12-29T20:44:33.322Z`  
Profile source: `reports/enrichment-batches/*.json` on `work/d1-6-missing-profiles-160-170-20261219`

## Scope and method

- Cross-checked all 100 queue items for catalog IDs 1–100 against the matching profile record in its declared `profileBatch`.
- Confirmed the corresponding profile record exists for all 100 IDs.
- Counted the queue's signal candidates and matched signals.
- Corrected an earlier faulty comparison: queue `matchedEvidenceIds` must be checked against `profile.evidence[].id`, not `profile.evidenceRefs`. The latter is a separate profile-level/feature reference field and is not the evidence collection used by the queue matcher.
- The queue implementation's `matchingEvidenceIds()` explicitly iterates `profile.evidence`, requires same normalized HTTPS URL, fresh checkedAt (maximum 30 days), an already represented profile claim, and supported source text; it then returns the matching `evidence.id` values. Therefore the queue's matched IDs originate from the profile evidence collection by construction.
- To validate the correction, inspected the actual `profile.evidence[].id` arrays for all seven profiles that the incorrect field comparison had flagged: IDs 21, 22, 38, 53, 54, 55, and 83. All matched IDs for each of these seven profiles were present in `profile.evidence[].id`. The earlier 17-gap finding is withdrawn.
- This structural check does not independently reopen or validate vendor pages, pricing, currency, region, billing basis, free-plan eligibility, trial duration, or currentness. No profile was changed and no candidate was promoted to verified.

## Results

| Check | Result |
|---|---:|
| Queue items in scope | 100 |
| Matching profile records found | 100 |
| Queue signal candidates | 484 |
| Profiles with at least one evidence-matched signal | 40 |
| Signals carrying matched evidence IDs | 190 |
| Confirmed false-positive gaps from the earlier `evidenceRefs` comparison | 7 profiles; withdrawn |
| Actual independent pricing claims verified by this check | 0 |

Queue disposition counts for IDs 1–100:

| Queue status | Profiles |
|---|---:|
| `candidate_signals_needs_review` | 41 |
| `requires_confirmation` | 34 |
| `no_reachable_source` | 12 |
| `homepage_only_needs_pricing_source` | 8 |
| `pricing_page_reachable_no_signals` | 3 |
| `profile_evidence_matched_pending_independent_review` | 2 |

## Safe-state checks and remaining work

- All extracted signals remain `verified: false`; a same-URL, fresh evidence match is still only `profile_evidence_matched_pending_independent_review`.
- The 34 `requires_confirmation` profiles remain blocked for conflict resolution.
- Profiles with zero scanner signals are not treated as proof of no price/free plan; their queue actions remain source discovery, page inspection, or confirmation.
- The full-catalog queue contains 1,250 IDs and 1,250 draft profile records, 708 profiles with candidate signals needing review, 165 requiring confirmation, and 154 with no reachable source. A draft profile is not the same as a verified or publishable profile.

Next: continue independent claim review in non-overlapping cohorts, reuse retained source captures, and record unknowns where evidence is insufficient. Do not mark any profile verified, merge this PR, or publish pricing data until the required independent review and QA gates pass.
