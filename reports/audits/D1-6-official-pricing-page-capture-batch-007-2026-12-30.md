# D1.6 official pricing-page capture — Batch 007

Date: 2026-12-30
Firecrawl job: `job_cc22083f42174d9be6cafcd4`
Source set: 40 candidate URLs from Batch 006; 40 unique catalog IDs.

## Execution

- 40/40 scrape operations completed.
- 39 pages returned HTTP 200; 1 returned HTTP 404.
- Failed URL: DeepL Help Center candidate for catalog ID 581 (404). This is a broken candidate URL, not evidence that DeepL has no pricing.
- Captures were limited to vendor-owned or official product domains, with the exception that the DeepL URL is an official support subdomain but no longer resolves.
- Existing Firecrawl credits only; no purchase or upgrade.
- No profile JSON was changed and no claim was marked verified. This report is source-context triage, not final human verification.

## Explicit source-context findings

| Catalog ID | Product | Official-page evidence captured | Safe interpretation / caveat |
|---:|---|---|---|
| 7 | Pipedrive | Lite US$14, Growth US$39, Premium US$59, Ultimate US$79 per seat/month billed annually. All plans show a 14-day free trial; no credit card required. | Strong explicit tier, unit, annual billing and trial evidence. Prices are shown VAT-exclusive. Add-ons are separate. |
| 15 | QuickBooks Online | Introductory offer $19/month for 3 months; list monthly prices shown as $38, $85, $140 and $340 for Simple Start, Essentials, Plus and Advanced respectively (with 50% promotional amounts also displayed). A separate Free offering appears. | Must keep promotional and standard prices separate, preserve offer period, and distinguish QuickBooks Free from the paid plans. |
| 329 | Firebase | Spark no-cost plan and Blaze pay-as-you-go plan; usage-based charges across products. Page advertises up to $300 free credit if eligible and product-specific 3-month Cloud SQL trial. | Not one flat SaaS subscription. Store product-specific quotas/rates and eligibility separately; do not present $300 credit as universal. |
| 333 | Prisma | Free $0/month, Starter $10/month, Pro $49/month, Business $129/month. Free plan has limits; paid plans include usage rates and overages. | Strong explicit monthly tiers; record limits and overage schedule separately. |
| 655 | CallTrackingMetrics | Marketing Lite $65/month and Marketing Pro $149/month, Sales Engage $274/month, Enterprise $1,999/month; yearly prepay for first three, Enterprise monthly. Monthly-billed rates shown as $79/$179/$329/$1,999. Page also promotes $0 plan fees for first month. | Strong pricing evidence, but usage charges and add-ons are additional. Intro offer must not replace recurring price. |
| 725 | Autodesk Forma | Pricing page routes Model Management, Preconstruction and Construction Operations to “Get a Quote”; describes flexible user/project/account-based pricing. | Quote-based; no public numeric price in capture. |
| 968 | Consensus | Free $0/month; paid tiers show $12/month ($144 annually) and $45/month ($540 annually). | Strong price candidates; exact plan names and included usage should be checked in full capture before encoding. |
| 999 | Box | Free Developer tier; one-user Free plan; paid Business plan starting at $70/user/month, annual billing only, minimum 3 users. Separate usage-based API/AI rates are shown. | Do not confuse Box Developer API usage rates with base collaboration plan pricing. |
| 1006 | Langfuse | Hobby Free; paid Core $29/month, Pro $199/month, Team $2,499/month; additional usage rates by units. | Strong tier candidates; verify plan names and billing cadence in full source context. Self-hosting is separately free/open source. |
| 1067 | LottieFiles | Individual tiers $9.99 and $19.99 per user/month billed annually; Team+ $24.99 per user/month billed annually; enterprise contact sales. | Preserve per-user unit and annual billing. Basic free library/preview access is not equivalent to a full paid plan. |

## Capture-only / needs further review

The following catalog IDs also have successful HTTP 200 captures, but this batch report does not promote their extracted candidate text into normalized claims: 19, 27, 31, 44, 48, 57, 245, 323, 336, 355, 379, 393, 520, 562, 631, 632, 808, 835, 852, 880, 929, 959, 961, 1099, 1169, 1184, 1240, and 4.

For these pages, the next reviewer must reconcile product identity, tier name, currency/region, billing interval, unit, included usage, overage, trial conditions, and whether displayed figures are promotional or recurring.

## Integrity rules

1. Do not infer a price from a CTA, marketing claim, or unrelated product page.
2. Keep usage fees, add-ons, minimum seats, one-time charges, promotional discounts and recurring base prices in separate fields.
3. Do not set `verified=true` solely because a page was captured or a number appeared in extracted text.
4. The 39 successful captures are not a completed review of the 706-profile / 2,052-signal queue.
5. Refresh the full-catalog audit after any profile-data changes; this batch itself made no profile-data changes.
