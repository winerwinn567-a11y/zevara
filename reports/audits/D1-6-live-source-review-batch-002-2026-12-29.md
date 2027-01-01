# D1.6 live official pricing-source review — batch 002 (2026-12-29)

## Batch result

- 100 distinct catalog profiles; 100 distinct vendor-owned pricing/plans URLs.
- Firecrawl batch: `job_ddefaedb3527b4563aba1e80`.
- Outcome: **100 completed, 0 failed, 0 cancelled, 0 HTTP errors**. All 100 returned HTTP 200.
- Usage: **96.25 existing credits** (volume discount applied); no purchase, subscription, or upgrade.
- Selection rule: non-overlapping with batch 001; official-homepage host match; URL path contains `pricing` or `plans`; excluded blog/help/docs/account/signup/marketplace paths and the previously reviewed 29 catalog IDs.
- Scope: capture current page content and explicit terms. Extraction is not independent claim verification. Preserve unknown currency, market, billing cadence, trial eligibility, contact tiers, usage and promotion details where the page does not state them.

## 100-page findings

| ID | Vendor | Current official-page evidence and disposition |
|---:|---|---|
| 2 | Mailchimp | Free $0 for up to 250 contacts; Essentials starts at $13/month; Standard $20/month with 14-day trial; Premium $350/month. At 10,000+ contacts a 15% first-12-month offer is shown. The 500-contact selector and contact/email overage limits must stay attached to each price. |
| 3 | Brevo | Free forever/no card. Starter displays $9/month and $97/year; Standard $18/month and $194/year; Professional $499/month and $5,389/year. Page also shows discounted $8/$16/$449 amounts with monthly/yearly selector; reconcile the selector and annual totals before updating price options. Starter includes 5,000 emails/month; Professional starts at 150,000 emails/month and 10 seats. |
| 6 | HubSpot Customer Platform | Free $0; Starter $7/seat/month; Professional $1,300/month; Enterprise $4,700/month; additional Core seats $45/$75 depending on tier. HubSpot Credits and marketing-contact allowances are separate usage costs. Professional/Enterprise onboarding fees are additional; do not combine HubSpot products. |
| 9 | Notion | Free $0/seat/month; Plus $10/seat/month; Business $20/seat/month; Enterprise contact sales. Page shows AI credit allocations and a limited Notion AI trial; credit purchases are separate from seat subscription. |
| 12 | ClickUp | Free Forever $0; Core $9/user/month billed yearly ($12 monthly); Business $17 ($25 monthly); Max $100 ($120 monthly). Automation allowances shown as 1K/10K/1M per month; some time-tracking/video features are trials rather than included paid entitlements. |
| 17 | Wave | Free $0; Pro $19 USD/month or $190/year; temporary $9.50/month offer for first 3 months. Page also exposes CAD $25/month and payment-processing fees (2.9% + $0.60 card; 3.4% + $0.60 Amex). Keep USD and CAD regional prices separate. |
| 20 | WooCommerce | Platform fee is $0; the page's cost examples show hosting commonly $25–$350/month and extensions $29–$299/year. Payment processing and hosting vary by provider. Do not treat the third-party hosting comparison as a WooCommerce subscription price. |
| 32 | Semrush | SEO & AI Search tiers show list prices $139/$199/$299/$549 per month and annual equivalents $117.33/$165.17/$248.17/$455.67 per month. Free $0/month is shown for a limited entry. Separate add-ons start at $10/$20/$45/$90 per month; keep product families distinct. |
| 35 | Make.com | Free $0; credit-based tiers show 10,000 credits/month and paid prices $12/$21/$38 per 1,000 credits in the captured pricing view. Annual credits expire after 12 months rather than monthly; overage protection and execution-credit rules matter. |
| 36 | Buffer | Free plan; Essentials $5/channel/month ($60/channel billed yearly); Team $10/channel/month ($120/channel billed yearly). Paid plans have a 14-day trial. Free allows 3 channels and 10 scheduled posts per channel; request limits differ by tier. |
| 39 | 1Password | Individual $3.99/month billed yearly and Families $5.99/month billed yearly; page displays $2.99/$4.49 promotional rates and an additional 25% off for the first 12 months. Keep standard price and introductory discount separate; trial terms require the linked terms page. |
| 40 | Bitwarden | Individual $1.65/month billed annually ($19.80/year); Families $3.99/month ($47.88/year); Teams $4/user/month annual; Enterprise $6/user/month annual. Official page offers free trials for paid plans; do not mix personal/family and business products. |
| 42 | Zoom Workplace | Basic Free; Pro and Business are billed per user/month annually; Enterprise contact sales. Page lists 10 GB/user cloud storage on paid tiers and separately priced add-ons. The captured text did not expose every base price cleanly; retain only amounts supported by the full pricing table. |
| 43 | Airtable | Team $20/seat/month billed annually or $24 monthly; Business $45/seat/month annually or $54 monthly; Enterprise contact sales. AI-credit allowances differ by plan; Portals have separate pricing from core seats. |
| 45 | Stripe Payments | Usage-based payment processing: 2.9% + $0.30 per successful domestic card transaction; international card surcharge and other payment-method fees are separate. Disputes $15; no single flat SaaS subscription price should be inferred from the page. |
| 46 | Jasper | Pro $59/month billed yearly or $69/month billed monthly; free trial CTA present. Business uses seat pricing and credit-based GEO/Agent features; credits are distinct from normal Chat/Canvas content creation. |
| 51 | Systeme.io | Free $0 (2,000 contacts, 3 funnels, 1 automation); Startup $17/month; Webinar $47/month; Unlimited $97/month. All plans include unlimited email sending and 0% platform transaction fees; no card required to start. Annual totals $170/$470/$970 were corroborated by the official affiliate page. |
| 53 | Miro | Free $0; Starter $8/member/month billed yearly; Business $20/member/month billed yearly; annual saves 20%. Business has a 14-day trial. Free includes 3 editable boards and 10 AI credits/month; AI credits are pooled monthly. |
| 54 | OpenRouter | Free, Standard, Business and Enterprise are credit/usage models, not ordinary subscriptions. Standard charges 5.5% and Business 8% when credits are purchased; BYOK includes $25,000/month of list-price inference without platform fees, then 5% over allowance. Enterprise custom. |
| 55 | Lovable | Free $0; Pro $25/month; Business $50/month; Enterprise contact sales. Credits power building, hosting and AI features; unused monthly credits expire two months after issue, while annual-plan credits expire one month after annual period ends. |
| 56 | CircleCI | Free $0/month includes up to 5 active users and 30,000 credits/month. Platform usage consumes credits across seats, compute and add-ons; credit packs and resource usage must be separated from seat price. |
| 75 | Trello | Free $0; Standard $5/user/month billed annually ($6 monthly); Premium $10 ($12.50 monthly); Enterprise $17.50/user/month billed annually ($210/year). Free/Standard command-run limits are 250/1,000 per month; Atlassian Guard is a separate $4/user/month subscription. |
| 76 | BambooHR | For companies over 25 employees: Core $10.25, Pro $17.50, Elite $25 per employee/month. For 25 or fewer employees: flat monthly rates $250/$425/$650. Volume discounts apply; price depends on employee count. |
| 78 | Close CRM | Four tiers show annual equivalents $9/$35/$99/$139 per user/month versus monthly rates $19/$49/$109/$149. 14-day free trial. AI credits are tiered per user/month and must remain distinct from seat pricing. |
| 81 | folk | Standard $24/user/month, Premium $48/user/month and custom Enterprise; every plan starts with a 14-day trial and no card. Enrichment, AI fields, Workflow Assistant and messaging have monthly per-seat limits. |
| 83 | Gorgias | Plans show total monthly prices $40/$90/$550/$1,430, split into Helpdesk and AI Agent components. Paid tiers expose no-card free-trial CTAs; annual pricing equivalents are also shown separately. Keep automation volume and AI Agent cost distinct. |
| 84 | Help Scout | Free plan includes 5 users, 1 Inbox and 1 Docs site. Standard $25/user/month annual or $30 monthly; Plus $45/$54; Pro $75/$90. Envoy is separately priced at $0.75/resolution; additional Inboxes may cost $10/month. |
| 87 | Basecamp | One project free forever for up to 3 people. 30-day trial. Freelancer $29/month; Pro $79; Pro Plus $99; Pro Unlimited $199/month billed annually. Extra 1 TB storage $50/month. |
| 89 | Smartsheet | Pricing table shows multi-currency member/month values with annual billing; USD examples include $12 and $24 per member/month. Premium add-ons start at $100/$125/month depending on feature. Region-specific currency values must remain separate. |
| 92 | GitLab | Free $0/user/month; Premium $29/user/month billed annually; Ultimate contact sales. Included compute minutes are 10,000/month per top-level group for Premium and 50,000/month for Ultimate. GitLab Credits are a separate limited-time promotional add-on. |
| 94 | Docker | Pricing page includes Free $0 plus usage, a $20/month paid tier, compute credits and Cloud Sandbox rates from $0.07/vCPU-hour. $50 compute credit and $30 monthly inference allowance are shown. This is not a universal Docker Desktop seat price; keep product scope explicit. |
| 98 | Greenhouse | Official pricing page reachable, but no stable numeric prices extracted. Plans are quote-led; keep price unknown and request a vendor quote rather than infer a list price. |
| 102 | Qlik Cloud Analytics | $300/month for 10 users billed annually; $825/month for 25 GB data; $2,750/month for 50 GB data. Trial CTA present; user-based and data-capacity packages are separate pricing bases. |
| 105 | Looker | No public base price extracted; Standard, Enterprise and Embed are custom quote products. Each platform includes 10 Standard and 2 Developer users. Data-token overages are $3/1M input tokens and $20/1M output tokens. |
| 109 | Fullstory | Official plans page reachable; captured content did not expose current prices. Free-plan question appears in FAQ but no definitive current Free offer or numeric price was extracted; keep unknown. |
| 111 | UserTesting | Plans are customized by user count, user types and features; vendor recommends speaking with sales. A preview trial and a free one-off test are separate from a subscription plan. |
| 112 | Crazy Egg | Plans $29/$99/$249/$599 per month, all billed annually. 30-day free trial. Official FAQ confirms a Free plan exists; exact limits should be captured separately. |
| 114 | Optimizely | Official plans page says price is built around business requirements and requires a custom quote. No public numeric list price. |
| 115 | LaunchDarkly | Developer Free $0 forever; Foundation usage pricing: $10/service connection and $8.33/1,000 client-side MAU billed yearly (monthly $12 and $10). 14-day trial. AI runs, session replays, errors, traces and logs have separate metered rates. |
| 116 | Statsig | Free includes 2M events/month and 50,000 session replays/month. Pro $150/month includes 5M metered events; overage $0.05 per additional 1,000 events. Pro page shows 100,000 session replays/month. |
| 117 | GrowthBook | Free plan exists; paid seat price $40/seat/month. Managed Warehouse and Event Forwarder include 2M events/month then $30/M; CDN requests and bandwidth have separate overage rates. |
| 118 | Flagsmith | Free plan and 14-day trials are shown; Start-Up overage $7 per 100,000 API requests. Page explains grace periods; no stable public paid starting price extracted. |
| 119 | Clerk | Free tier up to 50K users; paid Pro/Business plans have usage add-ons and included quotas. Page shows $20/month and $250/month plan values plus per-unit overages; exact tier mapping/annual basis must be matched to the complete table before updating prices. |
| 120 | Auth0 | Free $0/month; Essentials $35/month; Professional $240/month. Trial lasts 22 days, then Free activates automatically. Free plan includes 25,000 MAUs; startup program is a separate eligibility-based offer. |
| 121 | Okta | Starter $6/user/month; Core Essentials $14; Essentials $17; Professional and Enterprise custom. Workforce suites are billed annually; 30-day trial. Customer Identity has a separate $3,000/month annual base product and usage-based add-ons. |
| 125 | MongoDB Atlas | Free forever $0; shared/usage tiers show $0.01 and $0.08 unit rates; dedicated clusters start around $56.94/month; hourly compute pricing varies by tier. Do not collapse usage-based compute into a flat subscription. |
| 129 | Ghost(Pro) | Official pricing page reachable, but the captured response did not expose readable tier prices. Keep numeric prices unknown until the plan table is captured in full. |
| 134 | Builder.io | Free $0/user/month; Pro $24/user/month; Team $40/user/month; Enterprise custom. Free includes 15 Agent credits/day (60/month); paid Code plans include 500 credits/user/month; top-ups $25 per 500 credits. |
| 137 | Paddle | Pricing is quote-led; businesses selling products under $10 value are directed to bespoke pricing. No universal public percentage or fixed subscription price extracted. |
| 138 | Chargebee | Official pricing page shows a $0/$500K threshold and Flow trial/signup, but the rendered page does not expose a reliable plan-to-price mapping. Keep amounts unknown pending full tier/threshold review. |
| 144 | Adobe Acrobat Sign | UK locale displays GBP per-license pricing, including £9.99/month or £6.89/month annual-billed equivalent, with other tiers £14.16/£20.22/£24.94 per license/month excluding VAT. Free-trial links appear; keep UK GBP separate from US pricing. |
| 145 | Workato | Pricing is quote-based and combines platform plan, usage credits and add-ons. Credits are a common unit across Workato products; no public numeric plan price extracted. |
| 152 | Clearscope | $129/month and $399/month plans; 14-day free trial. Add-ons include tracked queries ($6.50/$5.50 per month), pages ($25/$15 per month) and drafts ($50/$20); keep plan tier and add-on units separate. |
| 154 | Mural | Free $0; Team $9.99/month billed annually or $12 monthly; Business shows $17/month billed annually. Additional support/service packages may be quoted separately; verify full Business monthly price before adding a monthly option. |
| 157 | Whimsical | Free $0; Pro $10/editor/month billed annually or $12 monthly; Business $20/editor/month billed annually or $24 monthly; viewers are free. Free includes 50 board objects/month and 50 document blocks/month. No time-limited trial stated. |
| 159 | Adobe Creative Cloud | Creative Cloud Pro regular $69.99/month on annual commitment billed monthly; eligible new subscribers pay $34.99/month for first 3 months then $69.99. 14-day refund window is not a free trial; 7-day trial shown is Adobe Stock, a separate product. |
| 160 | Sketch | $12/editor/month and $24/editor/month billed yearly for subscription tiers; one-time license $120/seat includes one year of updates. Free trial offered. Keep one-time license separate from subscription. |
| 163 | Axure RP | $29/month/user and $49/month/user tiers. 60% discount for nonprofits/education and 25% for government; monthly/annual upgrade terms and purchase-order quotes should be separated. |
| 164 | Balsamiq | Starter $16/editor/month ($192/year), Teams $24 ($288/year), Enterprise $35 ($420/year), all billed annually. Monthly AI credits per editor: 500/1,000/2,500; free trial and custom quotes. |
| 165 | Zeplin | Free $0; paid seat pricing $12/seat/month paid annually; Enterprise custom quote. Other displayed monthly values require plan/seat mapping before promotion. |
| 166 | Descript | Plans show $16/$24/$50 per month with 400/800/1,500 AI credits/month; Enterprise custom. Media hours and AI credits are distinct metered allowances. |
| 168 | StreamYard | Page displays $18/$44/$88 monthly and $14/$35/$68 annual-equivalent options; account access may reveal final pricing. Free is available as a downgraded tier; exact plan mapping should be retained from the full table. |
| 170 | Wistia | Free $0; Business $79/month billed annually; Signals $329/month; Enterprise custom. Business starts with 3 seats, extra seats $25; monthly credits 5,000+ and additional usage are plan-specific. |
| 173 | ElevenLabs | Free $0/month; Starter $6/month billed yearly (first month $1 promotion); Creator $22/month billed yearly (first month $11); current promo ends January 12. Credit allowances differ by tier; keep intro price separate from recurring price. |
| 174 | Murf AI | Free $0; Creator $19/month ($228/year); Business $66/month ($792/year). API is separate: TTS $0.01/1,000 characters, STT $0.12/hour; page also lists free trial and API credits. |
| 175 | Krisp | Free trial and $0 entry; individual plans $8/$15 per user/month billed yearly. AI Agent from $10/agent/month; call-hour packs and API credits are separate usage products. |
| 176 | Otter | Pricing page exposes $16.99, $8.49, $30, $24 and $8.33/$4.17 per user/month values; plan labels and billing toggle must be matched before numeric profile updates. |
| 178 | Fathom | Free forever; paid plans show $15/user/month annual equivalent or $19 monthly, and $25 annual equivalent or $34 monthly for higher tier. Other values appear in the comparison table; retain only plan-matched prices. |
| 180 | Five9 | Plans display $119 and $159 per concurrent user; usage-based charges may apply and minimum is 50 seats. Several packages require sales quote; avoid presenting price as a flat per-named-agent subscription. |
| 182 | LiveAgent | 30-day free trial, no card. Starter $15/agent/month billed annually or $19 monthly; Team $29/$35; Business $49/$59. 5-agent example totals $75/$145/$245 monthly on annual billing. |
| 183 | Front | $25/seat/month up to 10 seats; $65/seat/month up to 50; $105/seat/month at larger scale; billed annually. Free 14-day trial, no card; $0.39/conversation AI charge is separate. |
| 184 | Kustomer | Quote-led based on team size and volume; Voice and WhatsApp are pay-as-you-go. No public list price. |
| 186 | Zoho Desk | UK locale shows Express £5.60, Standard £12, Professional £18 and Enterprise £35 per user/month billed annually. 15-day trial, no credit card. Keep GBP/UK separate from US Zoho Desk prices. |
| 187 | HubSpot Service Hub | Free $0; Starter $7/seat/month; Professional $90/$100 per seat/month; Enterprise $150/seat/month. Professional requires $1,500 onboarding and Enterprise $3,500 onboarding; HubSpot Credits are separate usage costs. |
| 192 | NinjaOne | Starts at $1.50 USD/month at 10,000 endpoints and rises to $3.75 at 50 or fewer endpoints; price varies by region/products. 14-day free trial; quote required for exact needs. |
| 196 | GoTo Meeting | Starter/Professional plans show $12 and $16 per organizer/month billed annually; monthly rates $14/$19 are also displayed. Free trial CTA; keep organizer-based billing unit. |
| 198 | Dialpad | Pricing page capture only exposed AI Agent Credits and usage-based billing; no reliable public plan price extracted. Keep price unknown. |
| 199 | 8x8 CPaaS SMS | SMS usage pricing is quote-led with minimum spend of US$500/month. Do not use as a generic 8x8 communications suite subscription price. |
| 200 | Aircall | $99/month minimum; license tiers $30/$50 per license/month; AI voice agents include 50 minutes/month and conversation pricing $0.15–$0.35. Call-minute and AI usage are separate. |
| 202 | Acuity Scheduling | $16/$27/$55 monthly plan amounts (annual discount selector also shows $20/$34/$69); 7-day trial, no card; no permanent free plan. Exact monthly/annual toggle should be stored separately. |
| 204 | Cal.com | Individual Free forever; Teams $12/user/month billed yearly ($16 monthly); Organizations $28/user/month billed yearly ($37 monthly); 14-day trial on paid tiers; annual saves 25%. Enterprise custom. |
| 205 | Apollo.io | Free $0 with 900 credits/seat/year granted monthly; Basic $49/seat/month annual with 30,000 credits/year; Professional $79 annual with 48,000 credits/year; Organization custom. Eligible Free users can activate one 14-day Basic/Professional trial. |
| 206 | ZoomInfo | Starter packages start at $3,000/year; free-trial CTA and credit-based usage. Exact package scope and credit allowance require a sales quote. |
| 207 | Outreach | Seat-based platform pricing plus consumption-based AI credits; credits are consumed per AI action. Public page gives no numeric seat price; quote required. |
| 208 | Salesloft | Core packages and add-ons are priced per user, but the current page directs users to a sales quote. No public numeric list price. |
| 209 | Gong | Pricing is per user; public page does not expose a numeric amount. Quote required. |
| 212 | Demandbase | Platform fee plus flat per-user fee; flexible custom quote. No public numeric price extracted. |
| 213 | Chili Piper | Growth $1,250/month equivalent ($15,000/year), 15 seats and 45,000 AI credits/year; extra seats $45/month. Scale $3,500/month equivalent ($42,000/year), 30 seats and 150,000 credits/year; extra seats $50/month. Platform tiers annual-only; ChiliCal standalone $12/user/month is separate. |
| 214 | Highspot | Official pricing page is sales-led; no public numeric amount extracted. |
| 215 | Seismic | Official pricing page reachable; captured content contains customer case-study figures but no plan price. Do not mistake case-study savings for subscription price. |
| 216 | Showpad | Official pricing page offers request-a-quote; no public numeric amount extracted. |
| 217 | Braze | No free plan. Contract combines platform edition, Monthly Active Users, profiles, Action Credits and CX Services; free-trial CTA exists. No public numeric list price. |
| 221 | MailerLite | Free 250 active subscribers/2,500 monthly emails; Comfort $12/month or $10.80/month annual equivalent ($129.60/year) at 500 subscribers; Power $25 or $22.50 annual equivalent ($270/year). 14-day premium trial, no card; subscriber count changes price. |
| 222 | Campaign Monitor | 30-day trial for 500 contacts/500 emails; pricing varies by subscriber count and page extraction did not expose reliable tier-to-price mapping. Keep numeric plan price unknown. |
| 224 | AWeber | Lite $12.50/month billed annually; Plus $20/month billed annually; 14-day trial. Page advertises up to 4 months free but exact terms unclear. Done For You setup is separate ($20/month annual plus currently promoted $79 setup fee). Permanent Free plan unresolved. |
| 225 | GetResponse | At 1,000 contacts: Starter $19/month or $15.58 annual equivalent; Marketer $59/$48.38; Creator $69/$56.58; Enterprise custom. New Free accounts receive 14-day premium-feature trial; Free has 500 contacts/2,500 newsletters/month. |
| 226 | Moosend | 30-day trial, no card, up to 1,000 contacts and unlimited sends. Pro price depends on contact count; monthly, biannual (15% off) and annual (20% off). Current $7/$9 display lacks visible selector/billing basis; numeric starting price withheld. |
| 227 | Twilio Segment | Candidate URL is broad Twilio product pricing, not Segment-specific pricing. Page lists many Twilio product usage rates; do not apply generic email/voice/SMS prices to Segment. Canonical Segment-specific pricing still needed. |
| 229 | Hightouch | Official pricing page reachable but no readable numeric prices extracted. Keep price unknown pending full pricing/quote evidence. |
| 232 | Paylocity | Official pricing page reachable; no public numeric prices extracted. Sales quote required. |

## Profile changes applied from this batch

The following profile JSON files were refreshed with dated official evidence while keeping independent-review state unchanged:

- MailerLite (221): annual equivalents, selected 500-subscriber tier, free-plan limits and 14-day no-card trial.
- AWeber (224): Lite $12.50 and Plus $20 annual-billed monthly equivalents; trial and promotion caveats; Free-plan conflict preserved.
- GetResponse (225): 1,000-contact price tier, annual equivalents and Free/14-day premium-trial distinction.
- Moosend (226): current trial and billing options; dynamic price remains unknown because contact selector/cadence was not captured.
- Cal.com (204), Apollo.io (205), Chili Piper (213): fresh annual-price/credit/trial evidence attached; monthly terms kept separate.
- Whimsical (157): annual vs monthly prices and Free-plan limits separated; no trial inferred.
- Adobe Creative Cloud (159): regular vs first-three-month new-subscriber offer separated; 14-day refund window not mislabelled as a trial; Adobe Stock trial excluded.

All affected profiles remain in `in_progress`; none was promoted to `verified`. Prices not clearly mapped to plan, billing interval, market or contact/seat tier remain withheld. The full-catalog audit must be rerun against the updated profile branch before accepting refreshed queue counts.

## Next actions

1. Rebuild the 1,250-profile source audit and queue after these profile updates.
2. Reconcile remaining 709 candidate-signal profiles / 4,295 unmatched signals; independently review 157 requires-confirmation conflicts.
3. Repair broad or mismatched candidate URLs (e.g. Twilio Segment ID 227) and keep quote-only vendors price-unknown.
4. Continue non-overlapping canonical-page batches of at least 100; do not repeat batch 001 or batch 002 pages.
5. Keep D1.6 open until every profile has a complete plan contract, explicit price/currency/billing/usage/trial terms or a documented unknown, and independent claim review. No Main merge or Production deployment before QA passes.


## Post-correction full-catalog refresh

This batch is complete. The full-catalog official-source audit and per-tool evidence queue must be regenerated against the updated profile data in this branch; the previous report-only snapshot predates the batch-002 corrections.
