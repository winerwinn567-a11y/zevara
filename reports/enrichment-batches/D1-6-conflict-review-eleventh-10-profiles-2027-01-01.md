# D1.6 conflict review — eleventh 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 292, 342, 354, 358, 390, 401, 404, 424, 431, 433 from the refreshed conflict bucket.
This report records official-source findings. ID 390 is reconciled to prior completed research and is not re-researched. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 292 | Adobe Commerce | Official Adobe page offers customized pricing; no public numeric starting price. | Custom quote supported. Do not infer a price from license metrics or add-on unit labels. Source: https://business.adobe.com/products/commerce/pricing |
| 342 | Glide | Current GlideOS Free $0/month; Basic $25/month; Plus $50/month; Pro $125/month; Enterprise custom. Free includes 2 team members, 10 projects and 1 workflow; paid tiers include credits/member limits. | Current GlideOS prices supersede legacy Classic candidates such as $199/month. Keep current product tier and legacy Classic as distinct product/plan context. Sources: https://www.glideapps.com/pricing and https://www.glideapps.com/faqs |
| 354 | Magnific | Premium $20/month billed monthly; annual effective price is discounted and changes with current promotion. Plus $45/month billed monthly; higher tiers also available. | $20 monthly candidate supported. Keep annual discounts/promotions separate and do not treat promotional annual effective rates as monthly list price. Source: https://www.magnific.com/pricing |
| 358 | Udio | Free account has 10 daily credits plus 100 monthly credits. Standard $10/month and Pro $30/month; 7-day subscription trial is available. | Free plan, prices and trial supported. Credits are capped and reset; do not describe free usage as unlimited. Sources: https://help.udio.com/en/articles/10739199-changing-or-canceling-your-subscription and https://help.udio.com/en/articles/10739134-credits-and-credit-limits |
| 390 | Gumloop | Prior completed source review already exists for this profile; current queue still marks it for conflict review. | Do not repeat vendor research. Reconcile existing saved review and source evidence against the catalog record; keep this item pending until data state is updated. Existing official source: https://www.gumloop.com/pricing |
| 401 | TestRail | Essentials $22/user/month billed annually (up to 5 users); Professional $38/user/month annual; Enterprise $78/user/month annual. No permanent free plan; 30-day trial on every plan, no card. | $22/$38/$78 and 30-day trial supported. Preserve per-user and annual billing; don't mark Free plan yes. Source: https://www.testrail.com/pricing/ |
| 404 | Testim | Free up to 1,000 runs/month; 7-day trial can be enabled by contacting Testim. | Limited free tier and 7-day trial supported. Trial requires contact; do not assume self-serve. Source: https://docs.tricentis.com/testim/content/getting-started/setting-up-your-account.htm |
| 424 | Nuclino | Free up to 50 items, 3 canvases and 2 GB total storage. Starter offers 14-day trial, no card, 10 GB storage/user; Business 20 GB/user. | Free plan and 14-day trial supported. 2 GB and 10 GB are storage limits, not pricing amounts. Exact numeric paid price not established in retrieved official page excerpt. Source: https://www.nuclino.com/pricing |
| 431 | Swagger | Individual $19/user/month, Team $29/user/month, Enterprise $49/user/month; monthly and annual billing options, with 20% annual discount. “Try Free” is offered. | Candidate trial and paid prices supported; do not mark permanent free plan without a plan tier explicitly shown. Preserve per-user and billing-cycle details. Source: https://swagger.io/product/pricing/ |
| 433 | Plane | Free plan up to 12 users; new Plane Cloud workspaces get a 14-day Business trial, then move to Free if not upgraded. Self-hosted Community Edition is open source and has Free-plan features. | Free plan and 14-day trial supported. Queue's 8 GB RAM/50 GB storage/2 GB image values are deployment prerequisites/limits, not subscription usage entitlements. Sources: https://plane.so/pricing and https://plane.so/self-hosted |

## QA notes
- 9 profiles checked against official sources; Gumloop was deliberately not re-researched because prior completed work exists.
- Main corrections: Glide's current plans differ from legacy Classic; TestRail has no permanent free tier; Testim's trial requires contact; Plane infrastructure sizing is not a pricing entitlement.
- No profile was promoted to verified and no catalog data file was edited.
