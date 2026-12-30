# D1.6 official pricing recheck — catalog IDs 221–230

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: official-source cross-check of ten existing profile records. This is not final independent reviewer sign-off.

## Duplicate control and existing evidence

- All ten IDs 221–230 already had profile records before this review; no new profile records were created.
- ID 221 MailerLite already had 2026-12-30 pricing and trial evidence. Reused without another evidence row.
- ID 227 Twilio Segment already had 2026-12-30 pricing and overage-help evidence. Reused without another evidence row; its internal source conflict remains explicit.
- IDs 222–226, 228–230 received current official-source evidence in their existing files.
- No record was promoted to `verified`; all ten remain `in_progress`.

## Current official-source findings and dispositions

| ID | Vendor | Current source findings | Disposition |
|---:|---|---|---|
| 221 | MailerLite | Existing 30-Dec evidence: Free up to 250 active subscribers and 2,500 monthly emails; Comfort starts at USD 12/month; Power at USD 25/month; subscriber-based pricing; limited 14-day premium-feature trial, no card, distinct from permanent Free. | Same-day source capture reused; no duplicate evidence row. |
| 222 | Campaign Monitor | Current tiers Lite, Essentials, Premier and Enterprise; contact-count selector determines price; Lite 2,500 sends/month; Essentials/Premier unlimited campaign and journey sends; annual purchase saves 10%; current page confirms trial but does not restate duration/cap. | Added current page evidence. Existing 30-day/500-contact/500-send trial detail retained only as earlier official-source evidence; not re-normalized from the current page. Numeric price remains null. |
| 223 | Constant Contact | Lite/Standard/Premium start at USD 12/35/80 monthly. Current annual selector: USD 10.20/29.75/68 per month equivalent (15% savings). Current offer explicitly provides a 7-day trial with no card; page also shows a separate 30-day trial selector label. 30-day money-back guarantee is not trial duration. | Added current evidence and corrected annual equivalents. Trial duration set unknown because the current page shows more than one selectable duration; no false universal 30-day claim. |
| 224 | AWeber | Current pricing page: Lite USD 12.49/month billed annually; Plus USD 19.99/month billed annually; 14-day trials for both, card requirement not stated. Official docs confirm Free up to 500 subscribers and 3,000 sends/month. | Added pricing and Free-plan documentation evidence; corrected annual starting amounts and set Free available. Promotional “up to four months free” and Done For You setup remain separate/un-normalized. |
| 225 | GetResponse | At 1,000 contacts: Starter USD 19/month or USD 15.58 annual equivalent; Marketer USD 59 or USD 48.38 annual equivalent; Creator USD 69 or USD 56.58 annual equivalent. Free is forever-free, no card, up to 500 contacts and 2,500 newsletters/month; selected premium features are available for the first 14 days within Free. | Added current pricing and help evidence; corrected trial card requirement to no. The 14-day access is not a separate paid-plan trial. |
| 226 | Moosend | 30-day free trial, no card, up to 1,000 contacts and unlimited sends. After trial, choose a subscription or buy email credits. Pro price depends on contact count; monthly, biannual (15% discount) and annual (20% discount); Moosend+ and Enterprise are configurable/custom. | Added current pricing/FAQ evidence; kept numeric starting price null because the page capture does not expose the selected contact count and billing basis. No permanent Free plan. |
| 227 | Twilio Segment | Existing same-day evidence: Connections Free is $0 with 1,000 visitors/month; Team starts at $120/month and includes 10,000 MTUs. Detailed table/help show tiered MTU overage, while page FAQ states flat $10 per 1,000 visitors. | Same-day evidence reused; `requires_confirmation` retained. Do not conflate visitors and MTUs or choose one overage schedule without clarification. |
| 228 | RudderStack | Core Free: 250K events/month; Core Growth $265/month or $225 billed annually for 1M events/month; 30-day trial; Enterprise custom. Lookout Free: 1 live activation and 5K activated records/year; Lookout Growth starts at $1,000/month billed annually with 125K records/year. | Added current official evidence and updated checked date; Core events and Lookout activated-record meters remain separate. |
| 229 | Hightouch | Basic Reverse ETL Free: up to 2 active syncs, unlimited destinations and seats. Composable CDP and Agentic Marketing Platform use modular usage-based pricing and require a demo/quote; no public numeric price. | Added current official evidence in the existing profile file; no numeric rate inferred. |
| 230 | Workday | Workday Adaptive Planning offers a 30-day free trial with guided planning/reporting/dashboard access; paid pricing varies and requires a quote. Close & Consolidation is a separate quote-based package. | Added current product-specific evidence; trial is explicitly scoped to Adaptive Planning, not all Workday HCM/Finance products. |

## Official source URLs

- MailerLite: https://www.mailerlite.com/pricing
- Campaign Monitor: https://www.campaignmonitor.com/pricing/
- Constant Contact: https://www.constantcontact.com/pricing?offer=7day
- AWeber pricing: https://www.aweber.com/pricing.htm
- AWeber Free-plan documentation: https://docs.aweber.com/getting-started-with-aweber/aweber-information/how-much-does-aweber-cost
- GetResponse pricing: https://www.getresponse.com/pricing
- GetResponse Free/trial documentation: https://www.getresponse.com/help/can-i-try-getresponse-before-i-buy.html
- Moosend: https://moosend.com/pricing/
- Twilio Segment: https://www.twilio.com/en-us/products/connections/pricing
- Twilio Segment overage documentation: https://help.twilio.com/articles/52687910022299
- RudderStack: https://www.rudderstack.com/pricing/
- Hightouch: https://hightouch.com/pricing
- Workday Adaptive Planning: https://www.workday.com/en-us/products/adaptive-planning/pricing.html

## Files changed

- `email-marketing-002.json` — IDs 222–223.
- `email-marketing-003.json` — IDs 224–226.
- `pricing-2026-12-official-source-036.json` — IDs 228 and 230.
- `D1-6-pricing-profiles-121-140.json` — ID 229.
- ID 221 and ID 227 source evidence reused as already current; no duplicate evidence rows.

## Acceptance and remaining work

This is an official-source refresh, not independent reviewer sign-off or hands-on product testing. All ten review states remain `in_progress`; reviewer fields remain unset; no claims were promoted to verified. Keep unresolved trial durations, contact-tier prices, usage overage conflicts and product-specific trial scope explicit.

Next: validate changed records and exact-head CI. Do not merge PR #208 or deploy Production based on this batch alone.
