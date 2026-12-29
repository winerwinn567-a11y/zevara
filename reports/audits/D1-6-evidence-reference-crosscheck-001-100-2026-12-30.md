# D1.6 evidence-reference cross-check — catalog IDs 1–100

Checked: 2026-12-30  
Queue snapshot: `d1-6-audit-reports/reports/d1-6-pricing-evidence-review-queue.json`  
Queue generatedAt: `2026-12-29T20:44:33.322Z`  
Profile source: `reports/enrichment-batches/*.json` on `work/d1-6-missing-profiles-160-170-20261219`

## Scope and method

- Cross-checked all 100 queue items for catalog IDs 1–100 against the matching profile record in its declared `profileBatch`.
- Confirmed the corresponding profile record exists for all 100 IDs.
- For each signal carrying `matchedEvidenceIds`, recursively inspected the profile's `evidenceRefs` and checked whether every referenced evidence ID was present.
- This is a structural provenance cross-check only. It does not independently reopen or validate vendor pages, pricing, currency, region, billing basis, free-plan eligibility, trial duration, or currentness.
- No profile was changed and no candidate was promoted to verified.

## Results

| Check | Result |
|---|---:|
| Queue items in scope | 100 |
| Matching profile records found | 100 |
| Queue signal candidates | 484 |
| Profiles with at least one evidence-matched signal | 40 |
| Signals carrying matched evidence IDs | 190 |
| Matched signal records whose evidence IDs all exist in profile evidenceRefs | 173 |
| Matched signal records with one or more evidence-reference gaps | 17 |
| Profiles with evidence-reference gaps | 7 |

Queue disposition counts for IDs 1–100:

| Queue status | Profiles |
|---|---:|
| `candidate_signals_needs_review` | 41 |
| `requires_confirmation` | 34 |
| `no_reachable_source` | 12 |
| `homepage_only_needs_pricing_source` | 8 |
| `pricing_page_reachable_no_signals` | 3 |
| `profile_evidence_matched_pending_independent_review` | 2 |

## Evidence-reference gaps requiring repair or explicit disposition

| Catalog ID | Product | Matched signals | Matched signals with all IDs present |
|---:|---|---:|---:|
| 21 | ChatGPT | 4 | 2 |
| 22 | Grammarly | 1 | 0 |
| 38 | Dropbox | 5 | 3 |
| 53 | Miro | 7 | 0 |
| 54 | OpenRouter | 1 | 0 |
| 55 | Lovable | 4 | 2 |
| 83 | Gorgias | 2 | 0 |

These are provenance-link discrepancies, not proof that the underlying pricing claims are false. Before a profile can pass independent review, each gap must be reconciled against the exact vendor-source capture or removed from the matched state if it cannot be supported.

## Notable safe-state checks

- The queue correctly keeps all extracted signals at `verified: false`; matched signals are explicitly pending independent review.
- The 34 `requires_confirmation` profiles remain blocked for conflict resolution, not silently accepted.
- Profiles with zero scanner signals are not treated as proof of no price/free plan; their queue actions remain source discovery, page inspection, or confirmation.
- The full-catalog queue contains 1,250 IDs, 1,250 draft profile records, 708 profiles with candidate signals needing review, 165 requiring confirmation, and 154 with no reachable source. A draft profile is not the same as a verified or publishable profile.

## Next action

1. Repair/reconcile the seven provenance-gap profiles above against retained source captures.
2. Continue independent claim review in non-overlapping cohorts; use existing captures and record unknowns where evidence is insufficient.
3. Do not mark any profile verified, merge this PR, or publish pricing data until the required independent review and QA gates pass.
