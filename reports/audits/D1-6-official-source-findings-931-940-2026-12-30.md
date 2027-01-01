# D1.6 official-source reconciliation — IDs 931–940 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing event-management and ticketing profiles. IDs 931–935 were found in the 926–935 manifest; IDs 936–940 were found in the 936–945 manifest. All profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 931 | Swoogo | [Official pricing](https://swoogo.events/pricing/) lists Professional at $11,800/year with one full user, one reporting user, unlimited events and registrations; Enterprise custom. [SSO add-on](https://swoogo.events/security-compliance/sso/) is a flat $5,000/year, not per seat/event. Currency ISO is not explicit. | Refreshed Professional/Enterprise and separate SSO add-on; amounts remain text-only. |
| 932 | Eventzilla | [Official pricing](https://www.eventzilla.net/pricing/) lists free events with no platform fee and regional per-registration fees: US USD $1.50 Basic / 1.9%+$1.50 Pro / 2.9%+$1.50 Plus; UK GBP £1.50 / 2%+£1.50 / 2.9%+£1.50; Canada CAD C$1.50 / 1.9%+C$1.50 / 2.9%+C$1.50; Australia AUD A$1.50 / 2%+A$1.50 / 2.9%+A$1.50; EU EUR €1.50 / 2%+€1.50 / 2.9%+€1.50. Add-ons include Premium Features for Free Events ($49/month), Webinars ($11.99/month), Event Hub ($0.99/attendee), Done-for-You Setup ($499/event), Agency Unlimited custom. | Refreshed regional schedules and add-ons; add-on currency remains text-only where not explicitly ISO-coded. |
| 933 | Ticket Tailor | [Official US pricing](https://www.tickettailor.com/en-us/pricing) lists USD $0.60 per paid ticket pay-as-you-go or prepaid credits from $0.22/ticket; credits do not expire. Free events up to 5,000 tickets/year. White Label $49/month and Custom Domain $8/month. | Refreshed core rates and USD add-ons; no core monthly subscription. |
| 934 | TicketSpice | [Official pricing](https://www.ticketspice.com/pricing) lists Standard $0.99, Premium $1.49 and Pro $1.99 per paid ticket, plus 2.9%+$0.30 card processing. Free tickets $0.99 unless organizer also sells paid tickets; tickets $5 or less have $0.49 fee. No setup/support fees; custom processor adds 1% fee charged in USD. | Refreshed per-ticket and processing structure; bare ticket-fee currency remains text-only. |
| 935 | Tixr | [Official platform page](https://creators.tixr.com/products/platform) says fees depend on event type, volume and service tier; organizers control fee presentation and Stripe handles payment processing. A self-serve tier exists for smaller organizers; no numeric rate is public. | Refreshed custom fee structure and self-serve availability without inferring a rate. |
| 936 | Universe | [Official pricing](https://www.universe.com/pricing/) lists Starter/Standard at 2%+$0.59 per paid ticket and Pro custom; free events have no service fees. Fees vary by currency/location and taxes/payment processing may apply. | Reconfirmed ticket-fee model; amounts remain text-only because currency varies by market. |
| 937 | Splash | [Official pricing](https://splashthat.com/pricing) lists Pro and Enterprise with unlimited events/registrations. One user license is included; additional Builder, Host and Crew licenses can be added. No numeric subscription price is published. | Refreshed license model and plan differences; kept custom quote. |
| 938 | vFairs | [Official pricing](https://www.vfairs.com/pricing/) says custom packages/add-ons are available; no free plan. Annual license can be paid in any currency; no public numeric price. | Reconfirmed custom annual pricing and no-free-plan status. |
| 939 | EventMobi | [Official pricing](https://www.eventmobi.com/pricing/) shows US$3,500/event and US$7,900/year, but its FAQ separately says per-event starts at $3,000 and annual starts at $8,900. Free trial follows a personalized demo. | Kept `requires_confirmation` because the same official page conflicts; trial and add-ons refreshed. |
| 940 | Accelevents | [Official pricing](https://www.accelevents.com/pricing) lists Professional from $7,500/event and Business from $13,500/year for unlimited events; Enterprise/White Label custom. Unlimited admin seats and no per-attendee/transaction fees; optional add-ons are separate. Currency ISO is not explicit. | Refreshed starting prices and add-on distinction; amounts remain text-only. |

## Validation and safeguards

- IDs 931–935 were already present in `pricing-2026-12-official-source-926-935-001.json`; IDs 936–940 were already present in `pricing-2026-12-official-source-936-945-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- EventMobi's conflicting official figures remain unresolved; no one amount was selected.
- Ticket Tailor USD amounts are structured only from its explicit US currency selection; other bare dollar symbols remain text-only.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 941–950 against all existing manifests and `features/catalog.json` before source review. Do not repeat 931–940.
