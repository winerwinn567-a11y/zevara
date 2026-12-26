# D1.6 structural QA — batch 121–140 (2026-12-26)

## Scope
- Source file: `reports/enrichment-batches/D1-6-pricing-profiles-121-140.json`
- 20 profile records, catalog IDs: 204, 205, 206, 208, 213, 214, 215, 216, 217, 229, 236, 237, 238, 239, 240, 241, 242, 243, 244, 247.
- This is a structural and evidence-reference audit, not final independent verification of every commercial claim.

## Results
| Check | Result |
|---|---:|
| Profiles inspected | 20 / 20 |
| Required profile sections present (schemaVersion, reviewState, identity, pricing, monetization, evidence, review) | 20 / 20 |
| Profiles still correctly held at `in_progress` | 20 / 20 |
| Plan rows inspected | 57 |
| Plan rows with at least one evidence reference | 57 / 57 |
| Evidence records | 26 |
| Broken plan/trial evidence references | 0 |
| Missing pricing page URLs | 0 |
| Assigned independent reviewers | 0 / 20 |

## Guardrails
- No profile was promoted to Verified.
- No price, currency, region, billing interval, free-plan or trial claim was changed in this QA pass.
- The structural pass does not establish that every plan amount is current, that all regional checkout prices are captured, or that all usage limits/features are complete.
- All profiles remain in progress pending claim-by-claim source review and independent full-profile QA.
- Main and Production were not changed.

## Trial claims needing human-level full-profile review
- ID 204 Cal.com: freeTrial=yes; trial evidence refs: d16-204-official.
- ID 205 Apollo.io: freeTrial=yes; trial evidence refs: d16-205-trial.
- ID 217 Braze: freeTrial=yes; trial evidence refs: none recorded.
- ID 243 ChartHop: freeTrial=yes; trial evidence refs: d16-243-official, d16-243-trial.

## Conclusion
The 20 profile objects are structurally complete under the batch schema, and all 57 plan rows have resolvable evidence references. This is a structural QA pass only; it is not a 100/100 completion or Verified sign-off.
