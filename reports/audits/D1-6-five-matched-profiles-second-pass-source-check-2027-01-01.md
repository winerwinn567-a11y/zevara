# D1.6 — second-pass official pricing source check for five matched profiles

Date: 2027-01-01
PR: #208
Method: re-read current vendor-owned pricing pages via public search index. This is a second-pass source check, not human approval and not a promotion to verified.

## Findings

| ID | Vendor | Current official-source evidence | Decision / limits |
|---:|---|---|---|
| 365 | Slido | Standard annual view: Basic US$0/free forever; Engage US$17.50/month billed US$210 annually; Professional US$75/month billed US$900 annually; Enterprise US$200/month billed US$2,400 annually. Separate one-time 7-day event options: Engage US$60/event, Professional US$240/event, Premium US$1,000/event. Prices exclude VAT. | Preserve annual and one-time event products as separate billing tracks. Basic is a free plan; 30-day money-back guarantee is not a free trial. Current FAQ says monthly payment is not offered. Do not collapse education pricing into standard plans. |
| 405 | Applitools | Starter is shown at $667/month, paid annually; unlimited users; 100,000 component checkpoints or 1,000 page checkpoints. Professional and Enterprise are customizable/quote-led. Official FAQ says a fully featured 14-day free trial is available. | Previous capture's $667 billing-unit ambiguity is resolved: monthly equivalent, paid annually. Currency code is not explicitly printed in the captured text; retain symbol-only amount unless another explicit currency source exists. Trial is 14 days. |
| 619 | SAP Sales Cloud | Official SAP product pricing page presents Request a demo and Request a quote; no public numeric plan amount appears in the captured page. | Keep numeric price unknown/custom quote. Monthly technical metadata does not establish a public monthly price or a standard per-user amount. |
| 640 | Sysdig | Main pricing page says pricing is tailored and requests a quote. Sysdig Secure licensing is based on hosts, serverless containers and serverless functions; AI Defense is priced by endpoint. Separate AI Defense page advertises a 14-day unlimited free trial. | Do not generalize AI Defense trial to Sysdig Secure or the entire Sysdig portfolio. Preserve workload/endpoint units; no public numeric price. |
| 646 | Gainsight | Customer Success Essentials and Enterprise both say Request Pricing; Essentials lists 10 included full users and 100 customers per user, Enterprise 20 full users and 200 customers per user. Product Experience is a separate product line and advertises a Free Trial CTA; no duration or card requirement is stated. | Keep Customer Success quote-led. Do not apply Product Experience trial CTA to Customer Success. The source does not state trial duration or card requirement. |

## Source URLs

- Slido standard pricing: https://www.slido.com/pricing
- Slido one-time event pricing: https://www.slido.com/pricing?plan=one-time
- Applitools platform pricing: https://applitools.com/platform-pricing/
- Applitools FAQ: https://applitools.com/applitools-faq/
- SAP Sales Cloud pricing: https://www.sap.com/products/crm/sales-cloud/pricing.html
- Sysdig pricing: https://www.sysdig.com/pricing
- Sysdig AI Defense trial: https://www.sysdig.com/ai-defense-trial
- Gainsight pricing: https://www.gainsight.com/pricing/

## Data and QA disposition

- This report records source-context findings only. No profile JSON was edited in this pass because the current batch-to-profile mapping for these five IDs was not proven from the compact file index.
- No reviewer identity was added; no reviewState or verified flag was changed.
- Slido's one-time event prices and annual subscription prices must remain distinct; Applitools currency remains symbol-only; Sysdig and Gainsight product-specific trial scope must remain distinct.
- Do not repeat these five exact source-page checks unless a source change or unresolved field warrants a targeted follow-up.
- PR #208 remains Draft/unmerged. No Main or Production change.