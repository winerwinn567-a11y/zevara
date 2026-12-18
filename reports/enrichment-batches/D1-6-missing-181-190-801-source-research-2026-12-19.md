# D1.6 missing profile source research — IDs 181–190 and 801

Date: 2026-12-19

Initial official-source pass, not a completed verification audit. Numeric price fields are populated only where official pricing results clearly exposed the plan price and billing unit. Uncertain terms remain unknown or require confirmation.

| ID | Product | Official pricing destination | Initial finding |
|---:|---|---|---|
| 181 | NiCE CXone | https://www.nice.com/pricing | Requires direct confirmation |
| 182 | LiveAgent | https://www.liveagent.com/pricing/ | Requires direct confirmation |
| 183 | Front | https://front.com/pricing | Requires direct confirmation |
| 184 | Kustomer | https://www.kustomer.com/pricing/ | Requires direct confirmation |
| 185 | tawk.to | https://www.tawk.to/pricing/ | Requires direct confirmation |
| 186 | Zoho Desk | https://www.zoho.com/desk/pricing.html | Requires direct confirmation |
| 187 | HubSpot Service Hub | https://www.hubspot.com/pricing/service | Requires direct confirmation |
| 188 | Freshservice | https://www.freshworks.com/freshservice/pricing/ | Requires direct confirmation |
| 189 | Jira Service Management | https://www.atlassian.com/software/jira/service-management/pricing | Requires direct confirmation |
| 190 | ServiceNow ITSM | https://www.servicenow.com/products/itsm.html | Requires direct confirmation |
| 801 | Coupa | https://www.coupa.com/ | Requires direct confirmation |

## Evidence cautions
- NiCE CXone: tiered package prices and consumption-based components; exact configuration requires confirmation.
- LiveAgent: USD 15/agent/month annual billing, USD 19 monthly, and a 30-day no-card trial.
- Front: USD 25/seat/month annual billing; trial duration and conditions require confirmation.
- Zoho Desk: free edition up to three users and Express at USD 7/user/month annual billing; regional currency may differ.
- HubSpot Service Hub: free tier up to two users and multiple billing options; starting price not normalized in this draft.
- Freshservice: Starter at USD 19/agent/month annual billing; trial duration unconfirmed.
- Kustomer, tawk.to, Jira Service Management: public prices and commercial terms not confirmed in this pass.
- ServiceNow ITSM and Coupa: no fixed public list price confirmed; keep as custom quote / not public pending vendor confirmation.

## Next checks
1. Open each official pricing page directly and record locale, currency, billing toggle, taxes, seat minimums, free-plan eligibility, trial duration/card requirement, and usage limits.
2. Validate every profile against the catalog-profile schema and D1.6 contract tests.
3. Keep reviewState in_progress until an independent reviewer verifies all material fields.
