# D1.6 official-source reconciliation — IDs 911–920 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing reputation, contact-center, event and experience-management profiles. IDs 911–915 were found in the 906–915 manifest; IDs 916–920 were found in the 916–925 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 911 | Yext | [Official FAQ](https://www.yext.com/knowledge-center/explore/yext-solutions/yext-faq) says pricing is custom by solution, location/provider count and annual contract term; multi-year commitments may lower unit rates. No free tier or standard free trial; existing customers can run scoped pilots. | Refreshed custom annual quote and no-trial policy. |
| 912 | SOCi | [Official pricing](https://www.soci.ai/pricing/) prices by locations and Genius Agents/skills, not users or profiles; usage limits can flex and bundles are available. No free trial. | Refreshed location/agent pricing basis and no-trial status. |
| 913 | ReviewTrackers | [Official plans](https://www.reviewtrackers.com/plans/) says pricing is per location/month paid annually. The location-count configurator does not expose a numeric amount in the current capture. Data Only, Starter and Essential tiers plus separate add-ons are listed. | Kept numeric price null; refreshed location-based annual unit and package lineup. |
| 914 | GatherUp | [Official pricing](https://gatherup.com/pricing/) explicitly shows USD: Local Businesses $99/month/location annual; Multiple Locations $60/month/location annual; Agency custom. Review Defense Reveal $45, Illuminate $125, Integrity $300 per location/month (annual commitment); Listings Management $40/location/month. 14-day full-access trial, no card. | Updated all product-specific plan prices, billing terms and trial. |
| 915 | Talkdesk | [Official pricing](https://www.talkdesk.com/pricing/) lists Digital Essentials USD $85/user/month, Voice Essentials $105, Elite $165 and Industry Experience Clouds $225. Talkdesk Express for US/Canada businesses under 50 employees includes 25 licenses and USD $100 free credit, no commitment. | Refreshed USD prices and separate small-business offer. |
| 916 | LivePerson | [Official pricing](https://www.liveperson.com/pricing/) lists Bronze, Silver and Gold and requests a quote/RFP; no numeric prices or billing unit. It says minimal add-ons and no service fees. LivePerson has been acquired by SoundHound AI. | Kept custom quote and added current portfolio transition context. |
| 917 | Twilio Flex | [Official pricing](https://www.twilio.com/en-us/flex/pricing) is current as of December 2026: new accounts receive 5,000 active-user hours; existing accounts 30 active-user months (or six months from first login). Paid models start at $35/monthly active user, $150/named user/month, or $1/active-user hour. Agent Copilot beta: $0.035/voice minute and $0.005/digital message. Twilio primitives billed separately. Currency ISO not explicit. | Refreshed trials, caps, usage meters and beta add-on rates; amounts remain text-only. |
| 918 | Eventbrite Organizer | [Official pricing](https://www.eventbrite.com/organizer/pricing/) allows unlimited free events at no cost; paid tickets incur 3.7% + $1.79/ticket and 2.9% payment processing/order. Buyer pays by default, organizer can absorb. Eventbrite Pro email marketing starts at $15/month; high-volume events custom. Currency ISO not explicit. | Refreshed fee dimensions and separated ticketing from Pro subscription. |
| 919 | Cvent | [Official pricing](https://www.cvent.com/en/event-management-software/cvent-pricing) lists Professional and Enterprise with Get pricing. Professional includes 15 user logins and lets buyers license selected solutions; Enterprise includes all logins and additional licenses/features. No public numeric price. | Reconfirmed modular quote and included-login limits. |
| 920 | Bizzabo | [Official pricing](https://www.bizzabo.com/pricing) lists Event Experience OS at $499/user/month billed annually (3-user minimum), starting at $17,999/year. Klik SmartBadge has separate single/multi-event pricing. Currency ISO not explicit. | Refreshed annual term and minimum users; prices remain text-only. |

## Validation and safeguards

- IDs 911–915 were already present in `pricing-2026-12-official-source-906-915-001.json`; IDs 916–920 were already present in `pricing-2026-12-official-source-916-925-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Numeric values were structured only where the source explicitly identified USD (GatherUp, Talkdesk); all other bare dollar symbols remain descriptive.
- Eventbrite ticket fees are not conflated with Eventbrite Pro subscription; Twilio trial entitlements are distinct from recurring paid models.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 921–930 against all existing manifests and `features/catalog.json` before source review. Do not repeat 911–920.
