# D1.6 field-level reconciliation — selected official claims (2026-12-26)

Scope: selected records within IDs 141–640 whose official pages directly supported additional trial, free-plan, user-limit or plan-context fields. This is not a full 500-profile reconciliation.

## Structured fields updated
| ID | Vendor | Change | Evidence handling |
|---:|---|---|---|
| 194 | Microsoft Teams | Added a trial user cap of up to 300 users. Existing one-month trial remains; eligibility/card terms remain unknown. | Added source capture reference to trial details and a free-trial user limit. |
| 230 | Workday Adaptive Planning | Set freeTrial=yes and durationDays=30. Card requirement and trial feature scope remain unknown. | Added official pricing-page evidence reference. |
| 354 | Magnific | Set freeTrial=yes; notes record 3- or 7-day options; durationDays stays null because there are two durations. | Added official documentation reference; trialType full_featured. |
| 367 | SurveyMonkey | Recorded Team pricing in notes only: $30/user/month, starting at 3 users, billed annually; no structured price or Team plan row was added because the currency ISO code is not explicit. | Currency ISO code not explicit, so no numeric price/currency was structured. |
| 369 | Alchemer | Added 7-day trial duration; card requirement remains unknown. | Added official documentation reference to trial details. |
| 605 | Capsule CRM | Added 14-day trial, no card required, and Free plan limit of 2 users. | Added official signup/pricing source references. |

## Supplementary evidence and notes (no pricing values changed)
- ID 193 Atera: captured MSP-specific pricing separately from IT Department pricing; no merging of segments.
- ID 228 RudderStack: captured official billing-plan documentation; existing free/growth/enterprise pricing structure retained.
- ID 254 Sage: captured UK pricing separately; not merged into the existing Sage 50 US profile.
- ID 292 Adobe Commerce: added official custom-pricing page as supplementary evidence; existing quote-based structure retained.
- ID 471 Soda: added official terms evidence for the Free Account and no-fee language.
- ID 509 Triple Whale: added vendor-owned blog evidence for the Free plan.
- ID 580 LanguageTool: recorded separate promotional USD display in notes only; existing EUR profile values retained pending region/renewal verification.
- ID 581 DeepL Write: added official plan taxonomy documentation; numeric values unchanged.
- ID 621 SentinelOne: added package-page context that displayed amounts are U.S. dollars per endpoint annually for 5–100 workstations and partner final pricing may differ; existing values retained.
- ID 639 Orca Security: added old vendor blog trial evidence only; current availability remains unconfirmed.

## Guardrails
- All affected profiles remain `in_progress` / `needs_independent_check`; no profile marked Verified.
- No unsupported ISO currency, regional mapping, credit-card requirement or trial duration was inferred.
- The 2,910 candidate signals across the full 500-profile scope remain to be reconciled.
- PR #208 remains Draft; Main and Production untouched.
