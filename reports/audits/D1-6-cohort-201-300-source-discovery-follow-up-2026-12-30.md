# D1.6 cohort 201–300 — source-discovery and conflict follow-up
**Review date:** 2026-12-30  
**Parent report:** `D1-6-cohort-201-300-independent-pricing-context-review-2026-12-30.md`  
**Scope:** follow-up on CloudTalk (ID 201), Shippo (294), and selected pricing-page/no-signal or source-discovery gaps.  
**Gate:** research-only; no profile JSON changed and no claim promoted to `verified`.

## CloudTalk (ID 201) — official pricing source found
Official source: https://www.cloudtalk.io/pricing/

The queue snapshot classified CloudTalk as `needs_source_discovery`, but its current official pricing page is reachable and gives a clear plan table:
- Starter: €25 per user/month billed annually, or €34 per user/month billed monthly; minimum 1 license.
- Essential: €29 per user/month billed annually, or €39 monthly; minimum 1 license.
- Expert: €49 per user/month billed annually, or €69 monthly; minimum 3 licenses.
- Expert 14-day trial is advertised without a credit card.
- One phone number is included; additional numbers and international calling bundles are separate. AI Receptionist has first 50 minutes free, then paid minute bundles; do not fold this into the phone-system seat price.
- Prices exclude tax. The current page states an 11% cost-recovery fee for US and Canada (Canada from 2 December 2026); regional treatment must be represented explicitly and not converted into a universal price.

**Disposition:** mark the old source-discovery item as resolved for source discovery only. Keep prices, trial and usage terms pending the normal profile evidence/field contract and exact regional mapping; do not imply that this report itself changed catalog data.

## Shippo (ID 294) — official pages still conflict
Official sources:
- Pricing page: https://goshippo.com/pricing
- Support plan overview: https://support.goshippo.com/hc/en-us/articles/360003855652-Shippo-Subscription-Plan-Overview

The current pricing page shows Pro at **$17/month** and **$205/year** for the entry 1–200 label tier. The official support article separately states **$19/month** for 31–200 labels and $205/year for annual billing, and also documents a 30-day Pro trial after the free Starter tier (up to 30 labels/month).

The annual amount ($205) appears on both pages, while the monthly amount differs. The support article does not expose a clear last-updated date in the retrieved page, so it is not safe to declare either monthly amount universally correct or assume a plan/region change without more evidence.

**Disposition:** retain `requires_confirmation` for the conflicting monthly fee. Record the two official URLs and the capture date, preserve the shared $205 annual figure only with its billing basis and label volume, and keep the 30-day trial separate from the free Starter plan. No price field should be silently overwritten.

## Previously reachable / no-signal pages — official context
These are useful resolutions of source context, not numeric price verification unless stated:

| ID | Vendor | Official source finding | Safe disposition |
|---:|---|---|---|
| 212 | Demandbase | https://www.demandbase.com/pricing/ describes a customized quote. Sales & Marketing uses a platform fee plus a flat per-user fee; Advertising and Data can be purchased as separate starting solutions. No public numeric rate card. | Keep numeric starting price unknown; pricing model is quote/platform-plus-user. |
| 221 | MailerLite | https://www.mailerlite.com/pricing and https://www.mailerlite.com/help/free-plan-update-faq show Free: 250 active subscribers, 2,500 emails/month and 2 seats; Comfort starts at $12/month; Power starts at $25/month; Enterprise is custom above 200K subscribers. A 14-day paid-feature trial is offered without a credit card. Billing scales with active subscribers and sending allowance. | Resolve no-signal from source-discovery perspective. Keep exact paid tier amounts tied to subscriber count and billing toggle; distinguish permanent Free from 14-day paid trial. |
| 227 | Twilio Segment | https://www.twilio.com/en-us/pricing/customer-data says pricing is based on monthly tracked users (MTUs). Connections has a free-trial path; Business and Customer Data Platform tiers use custom volume pricing/contact sales. | Do not invent a numeric entry price; store MTU basis and custom quote. |
| 293 | ShipStation | https://www.shipstation.com/pricing/ lists 30-day trial, no credit card, and monthly Starter from $14.99 for 50 shipments; Standard from $29.99 and higher tiers scale with shipment volume. Annual selection advertises 20% savings. | Resolve source discovery; keep volume tier, monthly/annual selection and trial terms attached to each plan. |
| 246 | Absorb LMS | https://www.absorbai.com/lms says quotes depend on learner count and features actually used, not a fixed package. | Custom quote; numeric starting price remains unknown. |
| 273 | Vanta | https://www.vanta.com/pricing directs buyers to a demo and personalized pricing; no public numeric price is shown in the retrieved page. | Custom quote; no numeric price inferred. |
| 267 | SpotDraft | https://www.spotdraft.com/blog/spotdraft-pricing (vendor-published article, 18 Sep 2026) says pricing is based on users or annual contract volume and does not publish a fixed rate card. | Treat as vendor-published context, not a live numeric rate card. Keep quote basis and request a direct quote for exact amount. |

## Queue impact and limits
- This follow-up adds source context for CloudTalk and the listed no-signal cases; it does not re-run or replace the dated full-catalog queue snapshot.
- The parent cohort still has 388 candidate signals and the previously reported queue distribution. The 15 earlier vendor checks remain in the parent report; this follow-up does not repeat them.
- Shippo's monthly amount remains unresolved because two official vendor-owned pages disagree.
- No profile JSON changed; no price, currency, billing interval, free-plan, trial or usage claim was promoted to `verified`.
- Next: update only source/evidence fields where the existing profile schema supports a precise reference, after checking current profile JSON and tests; then re-run the full-catalog audit/queue and review the remaining cohort items without duplicating prior captures.
