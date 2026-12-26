# D1.6 field-level reconciliation — selected official claims (2026-12-26)

Scope: selected profiles within IDs 141–640 with direct official-source support. This is not a full 500-profile reconciliation.

## Structured field updates
| ID | Vendor | Updated data |
|---:|---|---|
| 194 | Microsoft Teams | Added free-trial limits: up to 300 users and 10 GB cloud storage per user. Existing one-month trial remains; exact eligibility/card terms unknown. |
| 228 | RudderStack | Added five Core Growth tiers (3M, 5M, 7M, 10M and 25M events/month) with official monthly prices and 15%-discounted annual rates. Added 30-day Growth-trial cap of 25M cumulative events. |
| 230 | Workday Adaptive Planning | Free trial = yes; 30 days. Paid pricing varies; no public numeric subscription price displayed. Card requirement unknown. |
| 354 | Magnific | Free trial = yes; 3- or 7-day choice, so durationDays remains null. Trial is Premium-only, full access, limited-time, eligible individual desktop users; auto-converts to monthly Premium unless canceled. |
| 367 | SurveyMonkey | Added Team Advantage and Team Premier plan rows. Raw price text remains in billingUnit; structured price/currency remain null because ISO currency is not explicit. Added 50,000 and 100,000 annual response limits; minimum quantity 3 users on each plan. |
| 369 | Alchemer | Kept freeTrial=yes but set durationDays back to unknown: the official help article says 7 days but references 2018. Trial restrictions in notes are marked legacy pending current confirmation. |
| 581 | DeepL | Free trial = yes for selected Translator and Voice plans; one-time per customer. Duration and card requirement remain unknown. |
| 605 | Capsule CRM | Free plan up to 2 users; free 14-day trial; no card required. Added Free-plan user limit. |

## Supplementary evidence and notes (no unsafe field inference)
- ID 193 Atera: recorded MSP-specific prices separately from IT Department plans: Pro $129/$139, Growth $159/$189, Power $209/$249 per technician/month (annual-billed vs monthly); 30-day trial, no card. Currency ISO not inferred; no segment mixing.
- ID 254 Sage: captured UK product-specific values (Sole Trader Free £0, Sole Trader £7/month, Accounting Start £20, Standard £43, Plus £59, Payroll from £5/employee/month). Not mapped to Sage 50 or US pricing.
- ID 292 Adobe Commerce: official page directs buyers to customized pricing; quote-based model retained.
- ID 471 Soda: official terms state Free Account has no fees and limits are in Schedule I.
- ID 509 Triple Whale: vendor-owned blog describes Free plan; current entitlements remain anchored to live product/pricing source.
- ID 580 LanguageTool: official Premium page shows 2-year, annual, quarterly and monthly promotional options; existing EUR structured values retained because region, renewal price and promotion eligibility need confirmation.
- ID 621 SentinelOne: packages page confirms displayed USD prices are per endpoint annually for 5–100 workstations; partner final pricing may vary.
- ID 639 Orca Security: old vendor blog describes 30-day assessment/trial through AWS Marketplace; current availability unconfirmed.

## QA and guardrails
- All affected profiles remain `in_progress` / `needs_independent_check`; none marked Verified.
- No unsupported currency, region, renewal terms, card requirement or trial duration was inferred.
- The 500-profile scope still has 2,910 candidate signals requiring broader reconciliation.
- Audit baseline after evidence-backed additions: 4,095 plans, 3,043 available plans, 979 available plans without numeric price, 1,333 limit records.
- Latest tested commit before this report update: `71a3b9d`; test ×2, regression-tests ×2 and catalog-tests all passed.
- PR #208 remains Draft; Main and Production untouched.
