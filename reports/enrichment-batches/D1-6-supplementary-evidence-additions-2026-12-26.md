# D1.6 supplementary source evidence additions — 2026-12-26

Added 16 vendor-owned source records to existing profile evidence arrays. These are supplementary source captures only; no pricing numbers, plan entitlements, free/trial values, billing intervals, limits, feature fields, pricing statuses or review states were changed. All affected profiles remain in_progress/unverified and require independent claim-level review.

| Catalog ID | Vendor | Source type | Captured source |
|---:|---|---|---|
| 193 | Atera | Official pricing page | https://www.atera.com/msp-pricing/ |
| 194 | Microsoft Teams | Official documentation | https://www.microsoft.com/en-us/microsoft-teams/teams-trials |
| 228 | RudderStack | Official documentation | https://www.rudderstack.com/docs/dashboard-guides/billings-plans/ |
| 230 | Workday | Official pricing page | https://www.workday.com/en-us/products/adaptive-planning/pricing.html |
| 254 | Sage | Official pricing page | https://www.sage.com/en-gb/pricing/ |
| 292 | Adobe Commerce | Official pricing page | https://business.adobe.com/products/commerce/pricing.html |
| 354 | Magnific | Official documentation | https://www.magnific.com/ai/docs/magnific-free-trial |
| 367 | SurveyMonkey | Official pricing page | https://www.surveymonkey.com/pricing/ |
| 369 | Alchemer | Official documentation | https://help.alchemer.com/help/trial-features |
| 471 | Soda | Official documentation / terms | https://soda.io/legal/terms-and-conditions |
| 509 | Triple Whale | Vendor-owned blog | https://www.triplewhale.com/blog/free |
| 580 | LanguageTool | Official pricing page | https://languagetool.org/premium |
| 581 | DeepL Write | Official documentation | https://support.deepl.com/hc/en-us/articles/360019924499-About-DeepL-plans |
| 605 | Capsule CRM | Official pricing/signup page | https://capsulecrm.com/signup/ |
| 621 | SentinelOne | Official pricing/packages page | https://www.sentinelone.com/platform-packages/ |
| 639 | Orca Security | Vendor-owned blog | https://orca.security/resources/blog/orca-security-free-trial-aws-marketplace/ |

## Cautions retained
- Atera's page is MSP-specific; do not merge its terms into IT Department pricing without product-segment review.
- Sage page is UK-specific; keep regional values separate from US/global pricing.
- LanguageTool captured prices include a limited-time discount banner; verify standard and renewal prices.
- Midjourney trial page was excluded because it refers to niji·journey, not the catalog's Midjourney product.
- ERPNext pricing page returned no usable page text and was not added.
- Other differing URLs that were support, legal, homepage, blog or product pages remain candidates only; no profile pricing values were changed.

## QA
- Evidence IDs use `source-capture-<catalogId>-2026-12-26`.
- Evidence IDs retain the local capture-date suffix `2026-12-26`; `checkedAt` is `2026-12-25` (UTC, the runner's date at capture time) so the repository's future-date validator accepts it. `reviewer` remains null.
- The profile `reviewState` remains in_progress/needs_independent_check.
- PR #208 remains Draft and unmerged; Main and Production untouched.


## Subsequent field-level reconciliation
The source-capture-only phase was followed by structured updates for selected claims. See `D1-6-field-level-reconciliation-selected-claims-2026-12-26.md` for trial/free-plan/limit fields, plan tiers, region-specific notes and the revised audit baseline.