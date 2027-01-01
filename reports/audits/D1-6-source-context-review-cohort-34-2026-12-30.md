# D1.6 source-context review — existing 34-profile capture

Date: 2026-12-30  
Firecrawl job: `job_7bc2fa2ba33170b01c01e50b`  
Purpose: review existing official pricing-page captures against the queue's matched claims. This is a source-context triage report, not independent human approval and not a permission to set `verified=true`.

## Scope and safeguards

- Reused the completed 34-page capture; no pages were recaptured.
- Reviewed the returned source text and distinguished explicit price/plan terms from sales-only pages, product-specific limits, and marketplace/third-party sources.
- Do not convert these findings into verified claims automatically. Profile edits require a reviewer to reconcile the exact plan, billing period, region/currency, unit, and source date.
- Five previously identified literal-match misses remain unresolved: Trello (ID 75 Free plan wording), Acuity (ID 202 monthly price wording), Prezi (ID 363 trial wording), Zoho Inventory (ID 547 one-user wording), and Lawmatics (ID 740 contact-sales wording). This review resolves some of those contextually, but does not change verification state.

## Source-context findings

| ID | Vendor | Source-context finding | D1.6 disposition |
|---:|---|---|---|
| 43 | Airtable | Official pricing page states Free, Team at $20/seat/month billed annually, Business at $45/seat/month billed annually, Enterprise custom; FAQ also gives monthly-billed Team $24 and Business $54. Includes 1,000 records/base on Free and 500 AI credits/editor/month. | Clear source; preserve billing interval and per-seat unit separately. |
| 75 | Trello | Official pricing page contains $0 tier, Standard $5/user/month billed annually ($6 monthly), Premium $10/user/month billed annually ($12.50 monthly), Enterprise $17.50/user/month billed annually; FAQ explicitly asks about Premium free trial. | Free-plan claim is contextually supported; trial duration/status needs FAQ text review before encoding. |
| 202 | Acuity Scheduling | Official page lists $16/$20, $27/$34, and $55/$69 monthly price pairs and explicitly states 7-day free trial, no credit card; FAQ says no free plan. | Strong evidence for trial and no-free-plan; map each price to its exact billing option/plan before updating. |
| 214 | Highspot | Pricing page presents Good/Better/Best tiers and directs users to Contact sales; no public numeric price in capture. | Sales-led/custom quote; do not invent a starting price. |
| 247 | LearnUpon | Pricing page describes minimum cohorts (100/150/300 users); no numeric price surfaced in capture. | User minimum is not a price; keep numeric price unknown pending vendor quote. |
| 312 | Qdrant | Official pricing page explicitly states “Free forever”; no numeric paid price captured in the relevant extract. | Free-plan evidence; paid pricing needs separate context review. |
| 345 | Budibase | Official page includes $0 plan, a 14-day Cloud trial, and a “From $299/month” paid offering; several plans route to Contact sales. | Strong source; $299/month must be tied to the named plan and cloud/hosting terms. |
| 363 | Prezi | Captured title says “Start your 14-day FREE trial today”; prior literal matcher missed body phrase. | Trial claim contextually supported by page title; retain source snapshot and independently confirm signup conditions. |
| 365 | Slido | Official page shows Basic $0/free forever; Engage $17.50/member/month, Professional $75/member/month, Enterprise $200/member/month, billed annually; add-on member rates also listed. | Clear source; preserve annual billing and member unit. |
| 390 | Gumloop | Official pricing capture exposes Enterprise Custom Pricing; other tiers not surfaced in the extracted lines. | Custom quote supported; other tiers remain unknown. |
| 405 | Applitools | Official pricing page shows $667 and a free-trial CTA; extract does not establish the exact billing unit/period for $667. | Price candidate only; do not normalize until plan and billing unit are confirmed. |
| 412 | Checkmarx | Official page uses credits/rate-card calculator and says no self-serve free trial; personalized demo offered. | Usage-based/quote-led; no free-trial claim. Review linked rate card separately for numeric unit prices. |
| 458 | ZipBooks | Official pricing page contains Start free trial CTAs; captured lines do not show exact price or trial duration. | Trial CTA only; duration and paid prices remain unknown. |
| 526 | Planview ProjectPlace | Official page offers a fully-functional 30-day free trial and “Contact us for pricing.” | 30-day trial and quote-led pricing supported. |
| 547 | Zoho Inventory | Official page shows $29/$79/$129/$249 per organization/month billed annually; tier user counts include 3, 5, 10, 10; free plan section present. | Prior “1 user” matcher miss is not supported by the captured visible tier data; inspect the Free plan row before making any seat claim. |
| 619 | SAP Sales Cloud | Official page describes annual price prorated monthly for shorter contracts and user quantity blocks; numeric price was not exposed in the extracted lines. | Billing/quantity terms only; price remains quote/configuration dependent. |
| 640 | Sysdig | Official pricing page capture includes demo and trial CTA destinations but no explicit price or trial duration in extracted text. | Do not infer a free trial solely from a CTA; verify landing-page terms. |
| 646 | Gainsight | Official page lists included full users/customers per user and a Free Trial CTA; no duration or price extracted. | Trial CTA only; no duration/price assertion yet. |
| 666 | Guesty | Official page states Guesty Lite from $9/listing/month plus 1% per reservation and a 14-day trial; Lite is for 1–3 listings, Pro 4–199, Enterprise 200+. | Clear, unit-specific pricing; capture geography/tax and billing conditions before publishing. |
| 675 | GoGuardian | Official pricing page capture has no explicit price/trial terms in extracted text. | No claim to verify from this capture; retain unknown. |
| 683 | Coursera for Business | Official page states $399 per user/year for up to 499 users; 500+ users Contact sales. | Clear annual per-user price and enterprise threshold. |
| 690 | DrChrono | Official pricing page lists ancillary fees: $0.05/text, $0.07/page fax, $0.10/phone call, $30/provider/month, and payment/claim charges. | These are add-on/overage fees, not a base starting subscription price. Keep field-level distinctions. |
| 724 | Procore | Official page emphasizes unlimited users/data/support; no numeric subscription price in capture. | Sales/quote pricing; unlimited users is a feature, not free pricing. |
| 740 | Lawmatics | Official page lists 500 and 10,000 contacts and Custom pricing; additional contacts sold separately. | Contact-capacity evidence; “Contact sales” wording not established by these lines. Do not claim a free plan. |
| 749 | Everlaw | Official page says pricing depends on data managed and usage; core features/AI included, batch actions usage-charged. | Usage-based/custom pricing; no numeric base price extracted. |
| 881 | Junip | Source is Shopify App Store (third-party marketplace), not the vendor's own pricing page. It lists free plan available, $29/$79/$299 monthly tiers and 7-day trials. | Useful corroborating evidence only; not vendor-owned official evidence. Keep sourceTrust downgraded and seek Junip-owned pricing source. |
| 892 | Athos Commerce | Pricing page capture has no numeric price/plan terms in extracted text. | Unknown; likely quote-led but do not assert without explicit source wording. |
| 909 | Podium | Pricing page CTA points to Contact Sales; no public numeric price. | Quote-led; no numeric starting price. |
| 939 | EventMobi | Official page lists per-event starting from $3,000 and annual starting from $8,900/year; other displayed values include $3,500/year and $7,900/year for packages/options. Usage add-ons include streaming from $500/event and badge pricing. | Strong evidence, but reconcile the different package figures and distinguish per-event, annual, attendee and add-on units. |
| 965 | Auvik | Official page FAQ states comprehensive 14-day free trial, all Basic/Core features, no credit card required. | Clear 14-day trial; base price not shown in this capture. |
| 1188 | Principle | Official page states $129 per computer license and $99 per computer renewal. | Clear one-time license/renewal unit; do not model as monthly subscription. |
| 1231 | CSS Design Awards | Official submission page states $50 USD to submit a site. | Clear submission fee; classify as per-submission charge, not recurring plan. |

## Quality and remaining actions

1. No profile was marked verified by this report. The queue's `verified=false` state remains authoritative.
2. Before profile edits, reconcile all source claims against complete plan context, especially 405, 547, 619, 640, 646, 690, 740, 881 and 939.
3. The 34-page capture is not a full review of the 2,052 matched signals across 706 profiles. It is one bounded cohort only.
4. Keep unknowns explicit. A CTA, sales form, trial button, marketplace listing, add-on fee, or usage limit must not be converted into a base price without source context.
