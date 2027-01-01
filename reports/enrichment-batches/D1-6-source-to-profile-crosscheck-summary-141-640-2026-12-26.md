# D1.6 official source-to-profile reconciliation — missing-URL cohort (2026-12-26)

Compared all newly discovered pages against the existing profile records in their original JSON batch files.

- Profiles compared: 93/93.
- Discovered URLs already present in the profile pricing URL or evidence: 59.
- URLs differing only by case, trailing slash or query normalization: 7.
- Materially different URLs from current profile pricing URLs: 27.
- Materially different URLs that appear to be help/docs/blog/legal/signup/homepage/product pages rather than a dedicated pricing page: 13; these need claim-level review before being added as pricing evidence.

## Material URL differences
- ID 193 Atera: discovered https://www.atera.com/msp-pricing/; existing https://www.atera.com/it-department-pricing/; evidence refs 2; pricing status requires_confirmation
- ID 194 Microsoft Teams: discovered https://www.microsoft.com/en-us/microsoft-teams/teams-trials; existing https://www.microsoft.com/en-us/microsoft-teams/small-medium-business; evidence refs 1; pricing status requires_confirmation
- ID 210 Clari: discovered https://prod.clari.com/products/forecast/; existing https://aws.amazon.com/marketplace/pp/prodview-vdg3htlrsg24y; evidence refs 1; pricing status requires_confirmation
- ID 218 Iterable: discovered https://iterable.com/; existing https://iterable.com/request-a-demo/; evidence refs 1; pricing status requires_confirmation
- ID 228 RudderStack: discovered https://www.rudderstack.com/docs/dashboard-guides/billings-plans/; existing https://www.rudderstack.com/pricing/; evidence refs 1; pricing status requires_confirmation
- ID 230 Workday: discovered https://www.workday.com/en-us/products/adaptive-planning/pricing.html; existing https://www.workday.com/en-us/company/contact-us.html; evidence refs 1; pricing status custom_quote
- ID 254 Sage: discovered https://www.sage.com/en-gb/pricing/; existing https://www.sage.com/en-us/products/sage-50/pricing/; evidence refs 1; pricing status current
- ID 292 Adobe Commerce: discovered https://business.adobe.com/products/commerce/pricing.html; existing https://business.adobe.com/products/magento/pricing; evidence refs 1; pricing status requires_confirmation
- ID 351 Midjourney: discovered https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials; existing https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans; evidence refs 1; pricing status current
- ID 354 Magnific: discovered https://www.magnific.com/ai/docs/magnific-free-trial; existing https://www.magnific.com/pricing/5141119; evidence refs 1; pricing status current
- ID 367 SurveyMonkey: discovered https://www.surveymonkey.com/pricing/; existing https://www.surveymonkey.com/pricing/individual/details/; evidence refs 1; pricing status current
- ID 369 Alchemer: discovered https://help.alchemer.com/help/trial-features; existing https://www.alchemer.com/plans-pricing/; evidence refs 2; pricing status current
- ID 388 Langflow: discovered https://www.langflow.org/; existing none; evidence refs 2; pricing status not_public
- ID 471 Soda: discovered https://soda.io/legal/terms-and-conditions; existing https://launch.soda.io/databricks; evidence refs 1; pricing status current
- ID 509 Triple Whale: discovered https://www.triplewhale.com/blog/free; existing https://www.triplewhale.com/pricing; evidence refs 1; pricing status current
- ID 511 Rockerbox: discovered https://www.rockerbox.com/plans; existing https://www.rockerbox.com/; evidence refs 1; pricing status current
- ID 553 ERPNext: discovered https://erpnext.com/pricing; existing https://frappe.io/erpnext/pricing; evidence refs 2; pricing status current
- ID 554 NetSuite: discovered https://www.netsuite.com/portal/products/erp/order-management/pricing.shtml; existing https://www.netsuite.com/portal/products/erp.shtml; evidence refs 2; pricing status custom_quote
- ID 580 LanguageTool: discovered https://languagetool.org/premium; existing https://help.languagetool.org/hc/en-us/articles/39254510973335-What-subscriptions-does-LanguageTool-offer; evidence refs 1; pricing status current
- ID 581 DeepL Write: discovered https://support.deepl.com/hc/en-us/articles/360019924499-About-DeepL-plans; existing https://www.deepl.com/en/pro; evidence refs 1; pricing status current
- ID 605 Capsule CRM: discovered https://capsulecrm.com/signup/; existing https://capsulecrm.com/pricing; evidence refs 1; pricing status current
- ID 621 SentinelOne: discovered https://www.sentinelone.com/platform-packages/; existing https://sentinelone.com/pricing; evidence refs 1; pricing status current
- ID 582 MarketMuse: discovered https://www.marketmuse.com/; existing none; evidence refs 1; pricing status requires_confirmation
- ID 630 Netskope: discovered https://www.netskope.com/subscription-terms; existing none; evidence refs 1; pricing status custom_quote
- ID 634 Darktrace: discovered https://www.darktrace.com/; existing none; evidence refs 1; pricing status custom_quote
- ID 635 Arctic Wolf: discovered https://arcticwolf.com/solutions/security-awareness-and-training/; existing none; evidence refs 1; pricing status custom_quote
- ID 639 Orca Security: discovered https://orca.security/resources/blog/orca-security-free-trial-aws-marketplace/; existing none; evidence refs 1; pricing status custom_quote

## Safety
No pricing values, plan terms, free/trial fields, limits, features, pricing statuses or review states were changed. Supplementary source evidence records were added for 16 profiles only. A different URL is not automatically a better pricing source; some are support, trial, legal, product, homepage, or marketplace pages. Keep current pricing values unchanged until each source is assessed claim-by-claim.


## Subsequent updates
The cross-check itself did not modify pricing fields. Later claim-level reconciliation added supported plan, trial and limit values for selected profiles; see `D1-6-field-level-reconciliation-selected-claims-2026-12-26.md`. The 27 materially different URLs still require broader independent review.