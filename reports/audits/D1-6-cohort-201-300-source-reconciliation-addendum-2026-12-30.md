# D1.6 source reconciliation addendum — cohort 201–300
**Date:** 2026-12-30  
**Base cohort report:** `D1-6-cohort-201-300-independent-pricing-context-review-2026-12-30.md`  
**Scope:** Follow-up source discovery and conflict resolution. This addendum supplements the cohort report; it does not certify all profile claims.

## Confirmed source discoveries and corrections

### ID 201 — CloudTalk
Official pricing page: https://www.cloudtalk.io/pricing/

The previous queue snapshot marked CloudTalk `no_reachable_source` with no candidate URL. A current official pricing page is now reachable and publishes:
- Starter: €25/user/month billed annually or €34/user/month billed monthly.
- Essential: €29/user/month annually or €39 monthly.
- Expert: €49/user/month annually or €69 monthly; minimum 3 licenses. Starter and Essential can start with one license.
- Calling, phone numbers, and AI voice agents are separate cost components. One number is included; other numbers start at €6/month, varying by country. AI Receptionist has first 50 minutes free and bundles from €99/month; separate AI agent pricing must not be conflated with seat pricing.
- 14-day Expert trial, no card required; taxes excluded, with an additional 11% cost recovery fee for customers billed in US/Canada.

**Disposition:** This invalidates the old *no source found* classification, not every candidate claim (there were no signals in the queue). Update source discovery state and create explicit plan, region/currency, license, calling and AI-agent fields only from the exact relevant official-page context. The displayed EUR pricing must not be silently converted to USD.

### ID 294 — Shippo
Official pricing page: https://goshippo.com/pricing  
Official support article: https://support.goshippo.com/hc/en-us/articles/360003855652-Shippo-Subscription-Plan-Overview

The live pricing page displays a Monthly/Annual toggle and a $17/mo annual-billing effective price ($205/year). The official support article explicitly states the monthly Pro fee for 31–200 labels is $19/month, or $205 charged upfront for annual billing (10% discount). The same article lists $29, $54, $79, $139 and $199 monthly tiers for higher monthly label-volume bands, and says each plan's volume resets on 30-day billing cycles. Starter is free up to 30 labels/month; Pro has a 30-day trial.

**Resolution:** $17/month is the annual-billing effective rate (rounded from $205/12), not the monthly-billed subscription charge. The official support article resolves the apparent $17 vs $19 conflict. Store both billing options distinctly: $19 monthly; $205 annual prepaid (approximately $17.08 effective/month). Preserve label-volume tiers, trial and 30-day cycle. Do not store $17 as the monthly-billed amount.

### ID 221 — MailerLite
Official pricing page: https://www.mailerlite.com/pricing  
Official plan FAQ: https://www.mailerlite.com/help/plan-and-billing

Current plans are Free, Comfort, Power and Enterprise:
- Free: $0, up to 250 active subscribers, 2 user seats, 2,500 monthly email sends, 3 active automations, 3 active forms, and 1 digital product.
- Comfort starts at $12/month; 3 seats; monthly email allowance is 10× the subscriber tier ceiling; 50 active automations, 10 active forms and 10 combined websites/landing pages.
- Power starts at $25/month; unlimited seats, automations, forms, digital products and monthly sends subject to fair use and a stated subscriber ceiling of up to 200,000.
- Enterprise is custom for 200,000+ subscribers.
- Comfort and Power paid plans have 14-day trials. Free plan is a free tier, not a time-limited trial.

**Disposition:** The earlier reachable/no-extracted-signals queue state is stale. Record the 2026 plan rename (Growing Business → Comfort; Advanced → Power) and June 2026 free-tier reductions. Do not carry forward legacy plan names or old 500-subscriber/12,000-email free limits.

### ID 227 — Twilio Segment
Official Connections pricing: https://www.twilio.com/en-us/products/connections/pricing  
Official usage help: https://help.twilio.com/articles/52687910022299

The official page now exposes Free (up to 1,000 MTUs, $0), Team (base $120/month, includes 10,000 MTUs; 14-day trial), and Business (custom quote). Team overage is $12 per 1,000 MTUs from 10,001–25,000, $11 per 1,000 from 25,001–100,000, and $10 per 1,000 above 100,000. Free and Team include up to 250 API calls/objects per MTU; Free and Team list 10 seats. Contract can be monthly or annual (annual discount shown).

**Disposition:** The queue's pricing-page-reachable/no-signals state is stale. Keep Segment Connections pricing separate from other Twilio products and distinguish MTUs from API calls/objects. The official help article corroborates the $120 monthly base and tiered overage arithmetic.

### ID 212 — Demandbase
Official pricing page: https://www.demandbase.com/pricing/

The official page says pricing is customized through a quote form. It explains Demandbase for Sales & Marketing uses a platform fee plus a flat per-user fee; Advertising and Data solutions may be purchased as starting/standalone options. No public dollar amounts are listed.

**Disposition:** Keep price amount unknown / custom quote; record the pricing model (platform fee + per-user fee) without inventing an amount. This is a reachable source with no public numeric price, not a broken source.

### ID 232 — Paylocity
Official pricing page: https://www.paylocity.com/pricing/

The official page directs customers to request pricing and describes customizable HR, Finance and IT modules with optional add-ons. No public dollar amount or trial terms were found in the captured official page.

**Disposition:** Custom quote / contact sales only; no price or trial duration should be inferred.

### ID 293 — ShipStation
Official US pricing page: https://www.shipstation.com/pricing/  
Official UK pricing page: https://www.shipstation.com/en-gb/pricing/

The US page lists a 30-day free trial, no card required, monthly and annual billing choices, and volume-based Starter/Standard/Premium prices. US Starter begins at $14.99/month for 50 shipments, with 3 users. Standard begins at $29.99/month and Premium at $349.99/month. The UK page is materially different: it includes a Free tier at £0/month (50 shipments, 1 user, 1 store connection) and Starter at £10/month for 50 shipments. The Australian and Canadian search results also show different local-currency amounts.

**Disposition:** The earlier reachable/no-signals state is stale. Country-specific price and plan matrices must be separate records. Do not apply US pricing to UK/Canada/Australia. Preserve trial, shipment-volume and seat limits; API pricing is a separate product path.

## Status of source-only records
- Updated understanding is supported for IDs 201, 212, 221, 227, 232, 293 and 294.
- The previous queue snapshot is dated 2026-12-29 and still records several stale source states; this addendum is a dated correction layer, not a silent rewrite of the snapshot.
- No claim is marked verified merely because a page is reachable. No catalog profile JSON was changed in this addendum.
- Remaining cohort-wide work: resolve each claim against the correct product, plan, billing cadence, region, currency, usage unit, seat/user basis and trial conditions; preserve unknowns when official evidence does not disclose a value.
