# D1.6 pricing evidence review — cohort 001–100
**Review date:** 2026-12-30  
**Source snapshot:** `d1-6-audit-reports` — `reports/d1-6-pricing-review-packets.json` and `reports/d1-6-pricing-evidence-review-queue.json`  
**Scope:** contextual triage of catalog IDs 1–100, plus direct inspection of vendor-owned pricing pages for a focused subset.  
**Important:** this is a review artifact, not a claim that all 100 profiles or 451 candidate signals are verified. No production profile data was changed.

## Cohort snapshot

- 100 catalog profiles inspected in the queue.
- 451 extracted candidate claims across the cohort.
- 53 profiles had no extracted claim in the packet.
- All 451 candidate claim records reported HTTP 200 in the source snapshot; HTTP reachability does not establish claim accuracy.
- 0 claims are marked verified in the source review-packet summary.
- The queue contains draft values requiring independent review. This report preserves that gate.

## Direct vendor-source checks

| Catalog ID | Vendor | Official source | Findings from current page | Disposition |
|---:|---|---|---|---|
| 1 | ActiveCampaign | https://www.activecampaign.com/about/faq and https://www.activecampaign.com/free | Official FAQ says no free plan; 14-day Pro-feature trial; for 1,000 contacts Starter is $15/month billed yearly or $19 billed monthly. Price scales with contacts. | **Conflict to resolve:** packet has trial/usage claims but queue says freePlan draft “no”; confirm the source context and contact-count basis before writing profile. Candidate price is not a universal starting price. |
| 2 | Mailchimp | https://mailchimp.com/pricing/marketing/ | Current page shows Free for under 250 contacts, Essentials $13/month, Standard $20/month for 12 months promotional, Premium $350/month promotional; Free trial of Premium for 1 month is explicitly mentioned. Prices/limits depend on contact selection and offer terms. | **Partial context support:** free plan is limited to 250 contacts; $13 is Essentials entry at the displayed contact selection; promotional $20 is not a permanent Standard price. Record plan, contact count, promo duration and renewal price separately. |
| 3 | Brevo | https://www.brevo.com/pricing/ | Page fetch exposed only an embedded iframe; no readable plan details in this inspection. | **Not independently checked:** retain candidate claims as pending. Do not infer current price or free-plan details from the old packet. |
| 5 | Klaviyo | https://www.klaviyo.com/pricing | Vendor page says free plan up to 250 active profiles and 500 emails/month; Email plan starts at $20/month, with price scaling by active profiles; Marketing plan starts at $25/month for 500 active profiles. | **Partial context support:** queue draft $20 is only the Email plan at its base profile tier, not a universal all-product starting price. Distinguish Email vs Marketing and active-profile tier. |
| 6 | HubSpot | https://www.hubspot.com/PRICING and https://www.hubspot.com/Products/crm | Vendor pricing page shows Free at $0/month for up to 2 users; Starter marketing/customer-platform pricing varies by product and offer. HubSpot CRM page says Starter starts at $15/month per seat. | **Product-scope warning:** “HubSpot” is a suite. Do not assign one starting price without naming the product (CRM vs Marketing Hub vs Customer Platform) and billing period. |
| 7 | Pipedrive | https://www.pipedrive.com/en/pricing | Current page shows Lite US$14 per seat/month billed annually (US$168 per seat/year) and a 14-day free trial with no credit card. Other tiers are higher. | **Conflict to resolve:** packet/queue draft $14 annual price is directionally supported; old batch field showing $14 but billing interval annually must remain explicitly annual. Verify monthly toggle separately before populating monthly price. |
| 9 | Notion | https://www.notion.com/pricing | Page states Free $0/seat/month and Plus $10/seat/month; yearly billing saves up to 20%. | **Partial context support:** free tier and Plus price are explicit. If startingPrice means lowest paid plan, $10/seat/month is supported; if it means lowest available price, use $0 and keep the separate freePlan field. |
| 12 | ClickUp | https://clickup.com/pricing | Free Forever $0; Core $9/user/month billed yearly (regular $12); Business $17/user/month billed yearly (regular $25); Enterprise custom. | **Partial context support:** $9 is annual-billing effective monthly price, not the monthly-billed price. Free tier is explicit. Preserve billing interval and regular-price distinction. |
| 16 | Xero | https://www.xero.com/id/pricing-plans/ | Indonesia-localized page displays Premium $8.20/month for first 3 months, then $82/month. Page text inspected did not establish an ISO currency code. | **Conflict to resolve:** queue draft $27 and USD currency are not supported by this localized page. Do not overwrite with $82 or USD until region/currency basis is confirmed. Introductory price must not replace renewal price. |
| 17 | Wave | https://www.waveapps.com/pricing | Starter is $0. Pro is $19 USD/month billed monthly or $190 USD/year billed annually; promotional $9.50/month applies to first 3 months. | **Partial context support:** queue draft $19/month is supported as the regular monthly Pro price; distinguish the $9.50 introductory offer and $190 annual option. |
| 20 | WooCommerce | https://woocommerce.com/pricing/ | Core WooCommerce is free with no monthly subscription and 0% revenue share. Vendor estimates hosting at $25–$350/month and extensions at $29–$299/year. | **Model correction candidate:** classify core as free/open-source, not a subscription with a $25 starting price. Hosting and extensions are third-party/optional operating costs, not core plan price. |
| 22 | Grammarly | https://www.grammarly.com/plans | Page shows Free $0/month, Pro $12 USD, Enterprise contact sales; it also advertises a 14-day/$0 trial flow with reminder 2 days before trial ends. The extracted page text did not establish whether $12 is monthly-billed or annual effective price. | **Partial context support:** free and Pro price display supported; billing interval needs confirmation. Do not carry “annually” forward solely from an earlier scrape. |
| 75 | Trello | https://trello.com/pricing | Free is $0 for up to 10 collaborators/workspace. Standard $5 USD/user/month billed annually ($6 monthly); Premium $10 annually effective ($12.50 monthly); Enterprise $17.50 annually effective. | **Conflict to resolve:** queue $5 annual entry price and free tier are supported. Current pricing page does not establish a free trial; change draft trial=yes to unknown pending a separate official trial source. |

## Required data handling

1. Do not change `verified` to true based on HTTP 200, matching text, or a vendor page title alone.
2. For variable pricing, store the plan/tier, quantity basis (seats, contacts, active profiles, emails), currency, billing period, region, promotion window and post-promotion price.
3. Keep suite-level products (e.g. HubSpot) split by product family before publishing a single “starting price”.
4. Keep core software pricing separate from hosting, payment processing, add-ons and extensions (WooCommerce).
5. If currency, billing interval, current page rendering, or region cannot be established, retain `unknown` / `requires_confirmation`; do not guess.
6. The 100-profile cohort remains open: this focused page review does not close the other profiles or unreviewed claim types.

## Next work

- Continue non-overlapping review of IDs 1–100 using the evidence already captured; resolve the conflicts above before editing profile JSON.
- Inspect remaining profiles in the cohort by plan/region/quantity context; prioritize no-signal and no-pricing-source records separately.
- After claim review, run the profile validator and full regression; obtain Preview for the exact PR head before any merge.
- Keep PR #208 Draft and Production unchanged until all gates pass.
