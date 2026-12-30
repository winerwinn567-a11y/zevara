# D1.6 official-source reconciliation — IDs 841–850 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing tour/activity and hospitality booking profiles. IDs 841–845 were found in the 836–845 manifest; IDs 846–850 were found in the 846–855 manifest. All were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 841 | Peek Pro | [Official Peek Pro FAQ](https://www.peekpro.com/) says pricing is custom and quote-based, not a fixed monthly plan; exact fees are tailored to the operator and disclosed through a quote/Service Order. | Changed unknown pricing to custom quote; no third-party commission estimates imported. |
| 842 | Xola | [Official pricing](https://www.xola.com/pricing/) says no subscription and no added OTA fee; a customer-paid partner fee applies per purchase, but its amount is not public. The page shows US card processing at 2.39% + $0.30, with rates varying outside the US. | Set usage-based/needs-confirmation; separated partner fee from card processing. |
| 843 | Rezdy | [Official pricing](https://rezdy.com/pricing/) lists Foundation $49/month + 3% online and $1 offline/agent booking; Accelerate $99 + 3% and $0.85; Expansion $249 + 3% and $0.70. Prices exclude GST in Australia; fee may be passed to guests. | Added three plan structures and distinct online/offline fee meters; dollar amounts remain text-only because ISO currency is not explicit. |
| 844 | Bókun | [Official pricing](https://www.bokun.io/pricing) lists Free (1 user), Start $49/month +1.5% applicable bookings (up to 5 users), Plus $149 +1.25% (up to 10), Premium $499 +1% (unlimited); 14-day trial, no card; 0% Bókun fees on Viator/offline bookings. | Added free/paid plan ladder and trial. Dollar amounts remain text-only; free plan price is represented without a numeric currency-dependent amount. |
| 845 | TrekkSoft | [Official pricing](https://www.trekksoft.com/en/pricing) lists Starter €49/month, Accelerate €149, Ultimate €249, all billed annually; Enterprise custom. Direct online fees 3%/2.5%/2%; offline €1.50/€1/€0.50; OTA 3%/2.5%/2% or €0.50; payment gateway 2.5% + €0.25. | Added EUR plan prices and separate fee meters. |
| 846 | Little Hotelier | [Official pricing](https://www.littlehotelier.com/pricing/) advertises a 30-day trial, a variable 1% booking fee on qualifying Basic bookings, and no setup/subscription fee for Little Hotelier Payments (transaction fees apply). Final monthly prices depend on room/property inputs; prior USD $39/$179 capture retained as provisional. | Refreshed trial/fee evidence; existing displayed plan prices remain property-dependent and provisional. |
| 847 | Mews | [Official pricing](https://www.mews.com/en/pricing) confirms Core/Pro/Enterprise quote-led pricing, calculated per room; indicative flow is based on a 10-room property and final amount depends on property. | Kept custom quote; no numeric rate inferred. |
| 848 | Cloudbeds | [Official pricing](https://www.cloudbeds.com/pricing/) lists Flex/One and other products as Request Pricing; tailored to property. Direct booking engine/channel-manager reservations do not incur Cloudbeds commissions; metasearch commissions may apply to completed stays. | Kept custom quote and clarified direct-booking vs metasearch fees. |
| 849 | Lodgify | [Official pricing](https://www.lodgify.com/pricing/) has USD/EUR/GBP selector. USD annual-billing monthly equivalents: Basic $14, Starter $26, Professional $47, Ultimate $68; 7-day trial/no card, no setup fee, 0% booking commission; property count and billing term affect price. | Refreshed USD plan ladder and trial; monthly billing is higher and payment processing is separate. |
| 850 | SiteMinder | [Current official pricing](https://www.siteminder.com/pricing/) shows AUD/month for a five-room property, but the numeric amount is dynamically hidden in the captured page; actual price depends on room count/products, tax excluded. A prior capture showed USD $135/$179, which conflicts with current AUD display. Page advertises a 14-day trial. | Set `requires_confirmation`, withheld numeric prices and preserved both captures until region/property selection is reconciled. |

## Validation and safeguards

- IDs 841–845 were already present in `pricing-2026-12-official-source-836-845-001.json`; IDs 846–850 were already present in `pricing-2026-12-official-source-846-855-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Currency is structured only where the official source explicitly supports it (EUR for TrekkSoft; USD selector for Lodgify). Bare dollar symbols for Rezdy, Bókun and Xola remain text-only.
- SiteMinder's conflicting USD/AUD displays remain unresolved; price fields are withheld. Peek Pro and Mews remain quote-based.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 851–860 against all existing manifests and `features/catalog.json` before source review. Do not repeat 841–850.
