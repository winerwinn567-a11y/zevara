# D1.6 source-context recheck — first 10 remaining cohort profiles
Date: 2026-12-31
PR: #208 — `work/d1-6-missing-profiles-160-170-20261219`
Scope: initial official-source context checks for a subset of the 29 remaining IDs in the 1095–1206 cohort. This is research triage, not independent verification. No profile JSON was changed and no claims were promoted to verified.

| ID | Product | Source finding | Safe disposition / remaining check |
|---:|---|---|---|
| 1107 | Jitsi Meet | The profile correctly separates open-source/self-hosted Jitsi Meet from 8x8 Jitsi as a Service (JaaS). The existing candidate page is a JaaS page, not Jitsi Meet software pricing. | Keep Jitsi Meet software free/self-hosted; do not attribute JaaS tiers to the Jitsi Meet product. Verify current JaaS pricing only if separately catalogued as a managed product. |
| 1124 | Bynder | An official Bynder pricing FAQ says packages are custom-made and customers should contact sales; it does not publish numeric list prices. | Quote-led/custom quote; keep numeric price null. Confirm canonical pricing URL is a Bynder-owned current page rather than a developer-site copy. |
| 1176 | MuleSoft | Current official pricing says packages start at USD $2,000/month billed annually; packages include Mule Credits shared across integration, API, automation and agent capabilities. Pre-Commit has a $50,000 annual minimum; Unlimited is custom fixed pricing. A 30-day full-portfolio trial is described in official FAQ. | Reconcile old plan rows to new Mule Credits packaging; keep $2,000 starting price and $50,000 annual commitment distinct; confirm current trial eligibility and package allocation. |
| 1177 | Pipedream | Official pricing: Free $0 for development/testing; Startup is $99/month billed annually or $150 monthly, includes 10,000 usage credits and 100 users; Business is custom. Separately, official docs say Pipedream Workflows and String were deprecated effective 2026-12-17; Connect API, MCP Servers and API Proxy remain supported. | Critical product-boundary/lifecycle correction: do not present legacy Workflows subscription as currently purchasable. Separate Connect from deprecated Workflows and reconcile catalog identity before price changes. |
| 1181 | Thunkable | Official pricing shows Free $0 with 2,000 AI tokens, 3 public projects and 5 screens/project; Accelerator $19 monthly or $18 annual equivalent; Builder $59 monthly or $37 annual equivalent; Advanced $189 monthly or $99 annual equivalent. Enterprise and Education require sales. | Prices and publishing limits can be reconciled, but preserve annual vs monthly basis and publishing entitlements. |
| 1182 | Plasmic | Official pricing: Free $0; Starter $39/month billed yearly; Pro $103/month billed yearly; Scale $399/month billed yearly; Enterprise custom. Free includes 3 collaborators; paid plans include differing collaborator limits. | Annual monthly-equivalent pricing only; preserve collaborator limits and hosting badge conditions. Verify whether the page currently exposes any monthly billing amount before adding monthly alternatives. |
| 1183 | Builder.io Visual Copilot | Official Builder pricing now presents Code and Content as separate product tracks. Code Free $0/user/month; Pro $24/user/month; Team $40/user/month. Usage credits and collaborator caps vary by tier. | Do not blindly attribute the whole Builder platform price to Visual Copilot. Verify whether catalog ID 1183 represents Visual Copilot, Builder Code, or both; keep separate product scope and pricing references. |
| 1186 | Locofy | Official pricing lists Free (Hobby features for 7 days, then auto-converts to Hobby), Hobby $40/month, Pro $80/month; token allowances and frame limits differ. | Correct trial semantics: 7-day full-featured access auto-converts, not necessarily a no-card free trial. Confirm billing/currency selector and product name (Locofy Lightning). |
| 1190 | Lyssna | Official pricing and help center state Free $0 USD/month; Growth $199 monthly or $166/month ($1,990 annually); Enterprise custom. Participant-panel responses are charged separately. Free has 3 seats and 15 self-recruited responses; Growth has 5 seats and 5 in-depth studies/month. | Use the official help center for USD and monthly/annual comparison; keep participant-panel spend separate from subscription. |
| 1191 | Useberry | Official pricing shows Free €0; Growth €83/month billed yearly; Business €659/month billed yearly; Enterprise custom. Free includes 10 responses/month; Growth 300/month; Business 2,000/month. | EUR is explicit; preserve annual billing basis and response/seat limits. Confirm the current monthly toggle before adding monthly prices. |

## Source references
- Jitsi project: https://github.com/jitsi/jitsi-meet
- 8x8 JaaS pricing: https://cpaas.8x8.com/en/pricing/jitsi-as-a-service-pricing/
- Bynder pricing FAQ: https://dev.bynder.com/en/pricing/
- MuleSoft pricing: https://www.mulesoft.com/pricing and https://www.salesforce.com/ap/mulesoft/pricing/
- Pipedream pricing: https://pipedream.com/pricing
- Pipedream Workflows deprecation notice: https://pipedream.com/docs/workflows
- Thunkable pricing: https://thunkable.com/pricing
- Plasmic pricing: https://www.plasmic.app/pricing
- Builder.io pricing: https://www.builder.io/pricing
- Locofy pricing: https://www.locofy.ai/pricing
- Lyssna pricing: https://www.lyssna.com/pricing/ and https://help.lyssna.com/en/articles/4953377-plan-and-pricing-overview
- Useberry pricing: https://www.useberry.com/pricing/

## Guardrails
- These checks do not replace profile JSON updates, schema validation, full-catalog audit, or independent claim review.
- Keep all affected profiles `in_progress`; no reviewer identity and no `verified=true`.
- The remaining cohort IDs not covered here must continue in order after reconciliation with the cohort manifest.
- No Main merge, Production deployment, paid service, or paid upgrade.
