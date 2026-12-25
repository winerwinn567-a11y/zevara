# D1.6 official source-to-profile reconciliation — missing-URL cohort (2026-12-26)

Compared the 93 pages discovered by the 94-profile search batch against the existing profile records in their original JSON batch files.

- Profiles compared: 77/93.
- Discovered URLs already present in profile pricing URL or evidence: 46.
- URLs differing only by slash/query normalization: 5.
- URLs materially different from current profile pricing URL: 26.
- Among materially different URLs, paths that look like help/docs/blog/legal/signup/homepage rather than a dedicated pricing page: 13 (manual claim review required).

## Material URL differences
- ID 201 CloudTalk: discovered https://www.cloudtalk.io/pricing/; existing https://www.cloudtalk.io/Pricing/; evidence refs 1; pricing status current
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
No profile fields were changed by this comparison. A different URL is not automatically a better pricing source; some are support, trial, legal, product, homepage, or marketplace pages. Keep current pricing values unchanged until the source is assessed claim-by-claim.
