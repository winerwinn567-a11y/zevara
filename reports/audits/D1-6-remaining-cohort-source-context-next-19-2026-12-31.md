# D1.6 source-context recheck — remaining 19 cohort profiles
Date: 2026-12-31
PR: #208 — `work/d1-6-missing-profiles-160-170-20261219`
Scope: official-source discovery and pricing-context triage for the 19 IDs not covered by the first source-context note. This report does not claim independent verification. No profile JSON changed and no claims were promoted to verified.

| ID | Product | Official-source finding | Safe disposition / outstanding issue |
|---:|---|---|---|
| 1179 | Parabola / Prowork | Official Prowork page identifies itself as “Prowork (formerly Parabola)”. Basic is free for one user with 1,000 monthly credits; paid self-serve prices are not exposed in the captured page; Business is custom with applied-AI support. | Update identity/rebrand and credit model only after confirming catalog identity mapping; no paid numeric amount should be entered. |
| 1180 | Bravo Studio | Official pricing page currently emphasizes “Start free” and a Solo offering but the captured result does not expose plan prices or limits. | Keep numeric pricing unknown pending a full page/selector capture. |
| 1185 | Anima | Official pricing: Free $0; Growth $20/seat/month billed annually; Pro $40/seat/month billed annually; Business starts at $150/month billed annually; Enterprise starts at $500/month billed annually. Limited-time chat-message quantities are promotional. | Preserve per-seat vs workspace pricing, annual basis, build/chat allowances and temporary offer labels; verify currency code and annual totals before normalization. |
| 1187 | Abstract | No reliable current vendor pricing source was established in this search pass. | Hold price, lifecycle and source status for confirmation; do not use third-party pricing aggregators. |
| 1189 | Origami Studio | Official Meta documentation describes Origami Studio as a free Mac design/prototyping tool. | Free software; macOS-only product boundary. Do not attribute hosting or third-party services as Origami subscription pricing. |
| 1192 | Optimal Workshop / Optimal | Official pricing: Starter $199/month billed annually; five studies launched per year; unlimited seats and participant responses per study. Enterprise is custom. Participant recruitment is separately charged via credits or pay-as-you-go. | Distinguish subscription from participant recruitment spend; confirm currency from a first-party source before setting ISO currency. |
| 1193 | Dovetail | Official Dovetail One pricing introduces Bronze at $4,800/year for the platform plus $0.15 per credit and five users; Silver/Gold are sales-led. Gold includes a 30-day free trial. | Product transition to Dovetail One is material. Reconcile legacy product identity and avoid mixing old plan prices with new platform/credits/users model. |
| 1194 | Condens | Official pricing: Lite €15/month (or €165/year), Business €500/month (or €6,000/year), Enterprise custom. Lite includes one contributor; Business includes five contributors and unlimited viewers. | EUR is explicit; keep monthly and annual totals distinct and capture contributor/viewer limits. |
| 1195 | EnjoyHQ | Official UserTesting plans page presents enterprise consumption models (test-based consumption and team-based unlimited) with quote-led pricing; no public numeric rate. | Confirm whether EnjoyHQ remains a distinct purchasable product or has been folded into UserTesting. Do not assign UserTesting enterprise rates to EnjoyHQ without explicit mapping. |
| 1196 | Airtable Interfaces | Official Airtable pricing FAQ: Free $0; Team $20/user/month billed annually ($24 monthly); Business $45/user/month billed annually ($54 monthly); Enterprise Scale custom. Billing is per seat with edit permission; read-only collaborators are not billable. | These are Airtable platform plan prices, not an extra Interface-only subscription. Confirm feature/limit mapping before copying tiers. |
| 1197 | SeaTable | Official pricing page (updated 2026-12-22) shows Cloud Free (up to 25 users), Plus €7/user/month annually or €9 monthly, Enterprise €14 annually or €18 monthly; dedicated cloud is quote-led. Server/on-premises plans have separate user-count packages. | Separate Cloud from Server/on-premises. Preserve per-user unit, VAT exclusion and annual/monthly basis. |
| 1198 | Rows | Official Rows pricing page remains visible, but its acquisition notice says the product would wind down on 2026-05-31 after joining Superhuman. | Treat Rows as sunset/legacy, not currently purchasable. Do not show old Free/Plus/Pro prices as active offers. |
| 1199 | Airtable Cobuilder | Airtable official platform pricing applies to seat-based workspace plans; Team $20/user/month annual or $24 monthly, Business $45 annual equivalent or $54 monthly, Enterprise Scale custom. | Do not duplicate platform subscriptions as a separate Cobuilder fee. Confirm whether Cobuilder is a distinct billable SKU or a feature. |
| 1200 | Kintone | Official US pricing: $24/user/month, minimum five users ($120/month); full-featured 30-day trial. Official Southeast Asia page also displays a first-time-buyer promotion ($16/$20 against $24/$28 list prices), so regional promo must not replace US list price. | Keep US and Southeast Asia terms separate; record minimum five seats and 30-day full-featured trial. Do not universalize the regional offer. |
| 1201 | Nintex | No reliable first-party numeric list price surfaced. Third-party pages describe custom quotes and 30-day trial but are not sufficient primary evidence. | Keep numeric price unknown and source claims on hold until official Nintex pricing/trial documentation is captured. |
| 1202 | Process Street | Official pricing page describes Startup, Pro and Enterprise with Pro 14-day no-card trial; official help says plans are custom-quoted. Billable seat rules differ for organizations created before/after 2025-08-01. | Keep price custom/unknown; preserve trial and billable-role rule; do not reuse historical public prices. |
| 1203 | SweetProcess | Official billing guide states Small Team $495/year for up to 5 users; monthly $99 for up to 10 users plus $5 per additional user; annual $990 for up to 10 users plus $50 per additional user. Official pricing article states 14-day no-card trial. | Preserve user-count thresholds and additional-user formula; distinguish trial from paid plan. Currency code is not assumed solely from dollar symbol. |
| 1204 | Trainual | Official pricing: Training, Operations and Performance each start at $5/user/month billed annually; $3,000 minimum annual commitment across suites/seats; one-time $1,000 implementation fee. Demo-led; public page does not state a self-serve trial. | Keep $5 starting rate distinct from minimum commitment and implementation fee. Do not claim no trial beyond the reviewed source. |
| 1206 | Mighty Networks | No current first-party numeric pricing terms were confirmed in this search pass. Existing candidate is help documentation explaining plan selection, not a price schedule. | Keep numeric prices unknown until a current official pricing/checkout page or vendor-owned billing article is captured. |

## Source references
- Prowork: https://prowork.ai/pricing
- Bravo Studio: https://www.bravostudio.app/pricing/
- Anima: https://www.animaapp.com/pricing
- Origami Studio: https://origami.design/documentation/
- Optimal: https://www.optimalworkshop.com/pricing
- Dovetail One: https://dovetail.com/pricing/
- Condens: https://condens.io/pricing/
- UserTesting plans: https://www.usertesting.com/plans
- Airtable: https://airtable.com/pricing and https://support.airtable.com/articles/2277136852-airtable-plans-overview
- SeaTable: https://seatable.com/prices/ and https://seatable.com/help/subscription-plans/
- Rows pricing and sunset notice: https://rows.com/pricing and https://rows.com/blog/post/rows-is-joining-superhuman
- Kintone US and SEA pricing: https://www.kintone.com/en-us/pricing/ and https://www.kintone.com/en-sea/pricing/
- Process Street: https://www.process.st/pricing/ and https://www.process.st/help/docs/cost/
- SweetProcess: https://www.sweetprocess.com/sweetprocess-pricing/ and https://www.sweetprocess.com/kb/8LBTequD/article/Zps1bcRLV/how-sweetprocess-billing-works-users-pricing-and-billing-cycles/
- Trainual: https://trainual.com/pricing

## Guardrails
- Source-context triage only; no profile JSON changed and no claims promoted to `verified=true`.
- Keep the 19 records `in_progress` pending field-level reconciliation and independent review.
- Reconcile product boundaries, rebrands, sunset dates, regional promotions, minimum commitments, usage/credit models and add-on costs before changing structured price fields.
- No Main merge, Production deployment, paid service, or paid upgrade.
