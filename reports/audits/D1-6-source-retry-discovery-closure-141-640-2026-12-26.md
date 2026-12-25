# D1.6 source retry and pricing-page discovery closure — IDs 141–640 (2026-12-26)

## Retry queue
- Original retry action rows: 61.
- Official source pages now found/reconfirmed: 60/61.
- Existing profile URL/source reconfirmed: 44.
- Distinct official source candidates fetched: 16.
- Unresolved: 1 — ID 586 Outranking; official host returned Cloudflare 522.
- Do not repeat the 61-profile retry search without a material source change.

### Distinct sources from retry queue
- ID 230 Workday: https://www.workday.com/en-us/products/adaptive-planning/pricing.html
- ID 254 Sage: https://www.sage.com/en-gb/pricing/
- ID 351 Midjourney: https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials
- ID 354 Magnific: https://www.magnific.com/ai/docs/magnific-free-trial
- ID 367 SurveyMonkey: https://www.surveymonkey.com/pricing/
- ID 369 Alchemer: https://help.alchemer.com/help/trial-features
- ID 388 Langflow: https://www.langflow.org/
- ID 471 Soda: https://soda.io/legal/terms-and-conditions
- ID 509 Triple Whale: https://www.triplewhale.com/blog/free
- ID 553 ERPNext: https://erpnext.com/pricing
- ID 554 NetSuite: https://www.netsuite.com/portal/products/erp/order-management/pricing.shtml
- ID 605 Capsule CRM: https://capsulecrm.com/signup/
- ID 621 SentinelOne: https://www.sentinelone.com/platform-packages/
- ID 630 Netskope: https://www.netskope.com/subscription-terms
- ID 634 Darktrace: https://www.darktrace.com/
- ID 639 Orca Security: https://orca.security/resources/blog/orca-security-free-trial-aws-marketplace/

## Pricing-page discovery queue
- Original discovery rows: 17.
- Official-domain page captured for: 17/17.
- Distinct additional source candidates: 4.
- Remaining rows reconfirm an existing profile source rather than representing missing source data.

### Distinct sources from discovery queue
- ID 511 Rockerbox: https://www.rockerbox.com/plans
- ID 580 LanguageTool: https://languagetool.org/premium
- ID 581 DeepL Write: https://support.deepl.com/hc/en-us/articles/360019924499-About-DeepL-plans
- ID 635 Arctic Wolf: https://arcticwolf.com/solutions/security-awareness-and-training/

## Rendered-page queue
- 49/49 JavaScript-rendered pricing-page retries completed successfully with a 5-second render wait.
- Detailed reports: `D1-6-rendered-pricing-retry-001` through `-005`.
- No page retrieval failure; claim-level reconciliation is still required.

## Next work
The remaining work is not source discovery for these queues. It is claim-level comparison of 2,910 signals, resolving 59 conflicts, independently reviewing evidence and updating the remaining profile fields only where exact product/region/plan claims are supported.
