# D1.6 missing profile source research — IDs 181–190 and 801

Checked: 2026-12-20 (latest official-source follow-up)
Working branch: work/d1-6-missing-profiles-160-170-20261219
Status: official-source facts captured in draft records; all profiles remain in_progress.

| ID | Product | Official pricing evidence captured | Remaining qualification |
|---:|---|---|---|
| 181 | NiCE CXone | Public pricing page displays Omnichannel USD 110/agent/month; Essential 135; Core 169; Complete 209; Ultimate 249/agent/month plus USD 0.25/session. | NiCE's official AI-assistant information page clarifies CXone is not sold at a fixed public list price; figures are reference amounts only, not guaranteed contract quotes. Final terms depend on channels, agent volume, usage, configuration and selected capabilities. No regional price inferred. |
| 182 | LiveAgent | Starter USD 15/agent/month annual or USD 19 monthly; Team USD 29 annual or USD 35 monthly; Business USD 49 annual or USD 59 monthly. 30-day trial, no card. | Enterprise is normalized as a flat organization fee: USD 3,199/month equivalent on annual billing (USD 38,388 billed annually) for 80 agents, or USD 3,999/month on monthly billing; additional agents are priced separately. |
| 183 | Front | Starter USD 25/seat/month, Professional 65, Enterprise 105; page labels pricing as annual billing. | Official Help Center confirms 14-day Professional trial without card; trial limits include 15 teammates, 5 workspaces, 30 channels and 5,000 messages. USD accepted; no GBP/CAD/AUD amount captured. |
| 184 | Kustomer | Official pricing page states pricing is tailored and does not publish one-size-fits-all list pricing; request a tailored estimate. | Modelled as custom quote/not public; free plan and trial remain unknown. |
| 185 | tawk.to | Core platform free. Optional add-ons: AI Assist USD 29/month, Whitelabel 29, Voice from 29, Data Enrichment from 59. | Add-ons are per property; usage/credit terms differ. Core free status and paid add-ons are represented separately. |
| 186 | Zoho Desk | Free edition USD 0 for three users; Express USD 7/user/month annual or USD 9 monthly; Express capped at five users. | Other editions and localized regional prices require separate confirmation. |
| 187 | HubSpot Service Hub | Free up to two users; Starter USD 7/seat/month annual commitment or USD 20 monthly; Professional USD 90 annual commitment or USD 100 monthly; Enterprise USD 150/seat/month. | Confirm Enterprise billing cadence and eligibility/conditions for 14-day premium-edition trial. |
| 188 | Freshservice | Starter USD 19/agent/month annual; Growth 49; Pro 99. Official FAQ confirms unrestricted 14-day trial. | Card requirement and localized prices not confirmed. |
| 189 | Jira Service Management | Current Atlassian Service Collection page: Free for 3 agents; Standard USD 21.50/agent/month; Premium USD 55.28/agent/month; 14-day Standard/Premium trial, no payment information required. | Prices are for Service Collection bundle that includes Jira Service Management, not a standalone JSM SKU. Profile status remains requires_confirmation. |
| 190 | ServiceNow ITSM | Official page presents Foundation, Advanced and Prime packages with custom quote. | No fixed public list price captured. |
| 801 | Coupa | Official vendor homepage identified; no public pricing page/list price captured. | Keep price unknown/custom quote only after vendor confirmation; homepage alone is not proof of exact pricing. |

## Evidence cautions
- Numeric values are captured only where official vendor pages clearly exposed amount and unit.
- Unknown price, currency, billing, card requirement, trial duration, regional and usage values remain null/unknown.
- No regional price is inferred from US USD amounts.
- Source capture does not equal independent review or vendor verification.
- No profile is promoted out of in_progress by this research note.
- No Main or Production mutation is included.

## Next checks
1. Confirm missing Kustomer and Coupa commercial terms through current official vendor pages or direct vendor quote flows.
2. Recheck Front, HubSpot, Zoho and NiCE billing/seat and regional conditions.
3. Confirm whether Jira Service Collection price is suitable for comparison with standalone Jira Service Management.
4. Run the live official-source audit and build the per-tool evidence review queue when CI conditions/secrets permit.


## Follow-up regional and entitlement audit — 2026-12-20

- **HubSpot Service Hub (ID 187):** Rechecked the official currency-specific pages. UK GBP amounts are supported: Starter GBP 7 annual-commitment / GBP 18 monthly; Professional GBP 77 annual-commitment / GBP 85 monthly; Enterprise GBP 135 per seat/month. Australia AUD amounts are supported: Starter AUD 11 / AUD 31; Professional AUD 140 / AUD 155; Enterprise AUD 240 per seat/month. The attempted Canada currency selection returned a page displaying USD, not CAD; all five previously recorded CAD plan rows were removed and CAD values are now unverified. The USD page also shows Professional and Enterprise one-time onboarding charges (USD 1,500 and USD 3,500 respectively); onboarding fees should be displayed separately from recurring plan prices. The 14-day Customer Agent access is a separate offer, not a Service Hub subscription trial.
  Sources: https://www.hubspot.com/pricing/service?currencyCode=GBP ; https://www.hubspot.com/pricing/service?currencyCode=AUD ; https://www.hubspot.com/pricing/service?currencyCode=CAD ; https://www.hubspot.com/pricing/service/
- **Zoho Desk (ID 186):** Official pricing page/FAQ rechecked. USD view: Free for 3 users; Express USD 7/user/month annual or USD 9 monthly (maximum 5 users); Standard USD 14, Professional USD 23 and Enterprise USD 40 per user/month annual. A 15-day full-featured trial is available for any plan without a credit card; after trial, account downgrades to Free unless a paid plan is purchased. User caps are recorded where official details are explicit. The currency selector lists GBP, CAD and AUD, but this pass did not capture the localized amounts; no localized price is inferred.
  Sources: https://www.zoho.com/desk/pricing.html ; https://www.zoho.com/desk/express/ ; https://www.zoho.com/desk/pricing-comparison.html

The HubSpot Canada correction reduces the batch plan count by five; pricing audit expectations must be recalculated from the full catalog rather than assuming prior totals. Profiles remain `in_progress`; no Main or Production changes.


## Trial and usage-limit recheck — 2026-12-20

- **Front (ID 183):** Official pricing page and Help Center FAQ confirm a 14-day Professional-plan trial with no credit card. Trial constraints: up to 15 teammates, 5 workspaces, 30 channels and 5,000 messages; some features remain locked. Help Center states Front accepts US dollars. The draft now records the trial details and the official Help Center evidence; no GBP, CAD or AUD prices are inferred.
  Sources: https://front.com/pricing ; https://help.front.com/en/articles/2178
- **LiveAgent (ID 182):** Current official pricing page reconfirms 30-day trial without a credit card and clarifies agent capacity: Starter up to 15 agents, Team up to 30, Business any team size, Enterprise 80 included. Enterprise extra agents are USD 49/month on monthly billing or USD 39/month on annual billing. Four structured limit records were added for Enterprise/Starter/Team capacity and the additional-agent rate.
  Source: https://www.liveagent.com/pricing/

All records remain drafts with `reviewState=in_progress`; this update does not constitute independent review. No Main or Production changes.


## NiCE CXone commercial-pricing qualification — 2026-12-20

- **NiCE CXone (ID 181):** Rechecked the live official pricing page, which displays five package reference amounts: USD 110, 135, 169, 209 and 249 per agent/month; Ultimate additionally displays USD 0.25/session. The official NiCE information-for-AI-assistants page clarifies that CXone is not sold at a fixed public list price: actual contract pricing is usage-based and depends on channels, agent volume, selected capabilities and configuration. The structured plan amounts remain visible as public reference figures, but every plan and the profile notes now state they are not guaranteed quotes. Regional GBP/CAD/AUD, free access and trial terms remain unconfirmed.
  Sources: https://www.nice.com/pricing ; https://www.nice.com/information-for-ai-assistants

All profiles remain `in_progress`; no independent-review completion is implied. No Main or Production changes.


## Direct official-source refresh — 2026-12-20 (IDs 181–183)

- **NiCE CXone (ID 181):** Live official pricing page currently displays Omnichannel USD 110, Essential USD 135, Core USD 169, Complete USD 209 and Ultimate USD 249 per agent/month, with USD 0.25/session on Ultimate. The official NiCE AI-assistant information page explicitly says CXone is not sold at a fixed public list price and actual pricing is usage-based/tiered. Keep these displayed amounts as reference figures only, not contract quotes. Free access, trial terms and GBP/CAD/AUD prices remain unknown.
- **LiveAgent (ID 182):** Current official pricing page confirms Starter USD 15 annual-billing equivalent / USD 19 monthly, Team USD 29 / USD 35, Business USD 49 / USD 59 per agent/month. Starter supports up to 15 human agents, Team up to 30, Business any team size; Enterprise is USD 3,199/month equivalent on annual billing or USD 3,999 monthly, includes 80 agents, and additional agents cost USD 39 or USD 49 per month respectively. Trial is 30 days without a card. The page also exposes per-plan AI-agent and department limits; these are not yet fully structured in this profile.
- **Front (ID 183):** Current official pricing page confirms annual-billed prices: Starter USD 25/seat/month (up to 10 seats), Professional USD 65 (up to 50 seats), Enterprise USD 105. The official Help Center article (edited 2026-12-14) confirms a 14-day Professional trial without a credit card; 15 teammates, 5 workspaces, 30 channels, 5,000 messages; 10-recipient per-message limit; and locked Sequences, guest invitations, auto-reply and forwarding rules. Four numerical trial limits are now represented in structured limit records. Enterprise trial requires contacting Front. No GBP/CAD/AUD price is inferred.

Official sources rechecked:
- NiCE: https://www.nice.com/pricing ; https://www.nice.com/information-for-ai-assistants
- LiveAgent: https://www.liveagent.com/pricing/ ; https://support.liveagent.com/369705-LiveAgent-pricing-page
- Front: https://front.com/pricing ; https://help.front.com/en/articles/2178

These updates refresh the evidence timestamps and structure Front's numerical trial limits. All profiles remain `in_progress`; independent review and full profile enrichment remain outstanding. No Main or Production changes.


## Direct official-source refresh — 2026-12-20 (IDs 184–186)

- **Kustomer (ID 184):** Current official pricing page confirms there is no one-size-fits-all published price. Buyers complete a short assessment for directional ROI/cost estimates, then speak with sales for exact pricing. The page explicitly says estimates are directional, not binding. Public list price, free plan and trial conditions remain unknown.
- **tawk.to (ID 185):** Current official add-ons page confirms the core platform is free and add-ons are optional/per property. AI Assist is its own add-on: Free USD 0 (200 credits/month, 1 AI agent, 100 crawled pages); Growth USD 29/month or USD 290/year (2,000 credits, 3 agents, 500 pages); Business USD 99/month or USD 990/year (10,000 credits, 5 agents, 2,000 pages); Enterprise USD 399/month or USD 3,990/year (40,000 credits, 10 agents, 10,000 pages). Credits reset monthly; unused credits expire. Whitelabel USD 29/month, Voice from USD 29/month and Data Enrichment from USD 59/month. Voice is a separate add-on with a free tier and paid plans; do not conflate its limits with AI Assist. The profile now includes 12 structured AI Assist credit/agent/page limits.
- **Zoho Desk (ID 186):** Current official USD page reconfirms Free for 3 users; Express USD 7/user/month annual or USD 9 monthly (max 5 users); Standard USD 14, Professional USD 23 and Enterprise USD 40/user/month billed annually. Any plan has a 15-day trial without a credit card; account downgrades to Free after trial unless a paid plan is purchased. Currency selector includes GBP, AUD and CAD, but this source capture supplied USD amounts only; no localized price is inferred.

Official sources rechecked:
- Kustomer: https://www.kustomer.com/pricing/
- tawk.to: https://www.tawk.to/add-ons/ ; https://help.tawk.to/article/ai-assist-plans-and-subscriptions ; https://help.tawk.to/article/add-on-pricing-and-key-features
- Zoho Desk: https://www.zoho.com/desk/pricing.html

All three profiles remain `in_progress`; this is source capture, not independent review. No Main or Production changes.


## Direct official-source refresh — 2026-12-20 (IDs 187–189)

- **HubSpot Service Hub (ID 187):** Rechecked the live USD, GBP and AUD official pricing pages. Free remains USD 0 for up to two users. Current paid plans include monthly HubSpot Credits: Starter 500, Professional 3,000 and Enterprise 5,000; additional credits are USD 0.010 each and unused credits do not roll over. Required one-time onboarding charges are separate from recurring seats: USD 1,500 / GBP 1,310 / AUD 2,160 for Professional and USD 3,500 / GBP 3,050 / AUD 5,040 for Enterprise. The 14-day Customer Agent offer requires at least one paid Service seat and is not a general Service Hub subscription trial. Canada currency selector still returned USD in the captured response; CAD prices remain unknown.
- **Freshservice (ID 188):** Current official Freshservice for IT teams pricing shows Starter USD 19, Growth USD 49 and Pro USD 99 per agent/month billed annually; Enterprise is custom quote. Freddy AI Copilot is an optional USD 29/agent/month add-on. The pricing page offers a free trial, but the current capture does not establish its duration or card requirement; those fields remain unknown rather than borrowing the separate Freshservice for Business Teams 14-day terms. Monthly billing prices and GBP/CAD/AUD localized amounts remain unconfirmed.
- **Jira Service Management (ID 189):** Current official Atlassian pricing and licensing pages confirm the cloud offer is now Service Collection, which bundles Jira Service Management, Customer Service Management, Assets and Rovo; included apps cannot be purchased separately. Current monthly public amounts remain Free for up to 3 agents, Standard USD 21.50/agent/month and Premium USD 55.28/agent/month. Standard/Premium trial is 14 days without payment information, with possible extension to 30 days. Atlassian states usage-based billing started 2026-12-03; included automation, Rovo credits and Assets object allowances vary by tier. Keep all paid prices explicitly labelled as Service Collection bundle prices, not standalone JSM prices.

Official sources rechecked:
- HubSpot: https://www.hubspot.com/pricing/service/ ; https://www.hubspot.com/pricing/service?currencyCode=GBP ; https://www.hubspot.com/pricing/service?currencyCode=AUD ; https://www.hubspot.com/pricing/service?currencyCode=CAD
- Freshservice: https://www.freshworks.com/freshservice/pricing/
- Atlassian: https://www.atlassian.com/collections/service/pricing ; https://www.atlassian.com/licensing/service-collection

The pricing batch now contains one additional Freshservice Enterprise custom-quote plan; the catalog pricing-audit test expectation was increased from 4,081 to 4,082 total plan records (available-plan count unchanged). All three profiles remain `in_progress`; this is official-source capture, not independent review. No Main or Production changes.


## Direct official-source refresh — 2026-12-20 (IDs 190 and 801)

- **ServiceNow ITSM (ID 190):** The current official pricing page lists ITSM Foundation, ITSM Advanced and ITSM Prime and directs buyers to request a custom quote. No fixed public package price, free plan or trial terms were displayed in the captured page. Existing package records remain custom quote with no numeric prices; pricing-page URL and evidence date were refreshed.
- **Coupa (ID 801):** The official Coupa pricing destination did not expose a public fixed list price for the buyer-side Business Spend Management platform in the current capture, so the core platform remains custom quote / unknown for free plan and trial. Coupa's official supplier documentation separately confirms that the standard Supplier Portal is free and that optional supplier products have their own paid subscriptions (Verified USD 549/year, Advanced USD 4,800/year, and premium support tiers from USD 499/year). Coupa Advanced has a 30-day trial only for qualifying suppliers. These supplier-side offers are explicitly kept separate and are not treated as pricing or trial terms for the buyer-side Coupa platform.

Official sources rechecked:
- ServiceNow: https://www.servicenow.com/products/itsm/pricing.html
- Coupa: https://www.coupa.com/pricing ; https://docs.coupa.com/en/supplier-documentation/coupa-for-suppliers/announcements-and-general-information/programs-for-you

All profiles remain `in_progress`; this is official-source capture, not independent review. No Main or Production changes.
