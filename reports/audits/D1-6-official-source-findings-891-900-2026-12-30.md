# D1.6 official-source reconciliation — IDs 891–900 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing loyalty, review, subscription and AI customer-support profiles. IDs 891–895 were found in the 886–895 manifest; IDs 896–900 were found in the 896–905 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 891 | Growave | [Official pricing](https://www.growave.io/pricing) lists Free up to 200 orders, Entry $15/month/500 orders, Growth $199/1,500, Plus $499/3,000, Unlimited $999 with no overage; 14-day trial for Entry/Growth/Plus. Currency ISO is not explicit. | Corrected stale Entry $49 to current $15, added Free and Unlimited, and kept all dollar amounts text-only. |
| 892 | Athos Commerce | [Official pricing](https://athoscommerce.com/pricing/) offers Onsite Discovery, Offsite Discovery and Complete Discovery as standalone annual plans; modules/add-ons are scoped through sales. No numeric amount is public. | Kept annual custom quote; no rate inferred. |
| 893 | Ada | [Official demo page](https://www.ada.cx/demo/) offers an expert review, custom demo and ROI model; no public price or billing unit is disclosed. | Kept pricing unknown; demo CTA is not treated as a free trial or proof of quote terms. |
| 894 | Forethought | [Official pricing](https://forethought.ai/pricing) lists Team, Professional and Enterprise as Get a Quote. Pricing blends platform access and outcome-based usage; overages/add-ons may apply. Proof of Value using customer data replaces a traditional free trial. | Refreshed custom pricing and PoV terms; no numeric amount inferred. |
| 895 | Decagon | [Official AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-pnbnafhjefhhy) describes 12-month Platform Access under a private offer. It displays $1,000,000, but pricing is determined by the private offer; additional AWS infrastructure may apply. | Captured only the marketplace private-offer structure; no universal price or ISO currency inferred. |
| 896 | Sierra | [Official product page](https://sierra.ai/product) explicitly describes outcome-based pricing: pay only when software achieves agreed valuable outcomes. No numeric rate card is public. | Updated to outcome-based custom pricing; contract defines measurable outcomes. |
| 897 | Maven AGI | [Official product page](https://www.mavenagi.com/product/agent-platform) says annual platform fee is based on deployment scope plus usage based on agent work. AWS Marketplace lists a 12-month Enterprise minimum of $25,000, with final price based on scope, complexity and resolution volume; AWS infrastructure may add cost. | Added marketplace minimum as text-only, not a universal list price; retained custom quote. |
| 898 | PolyAI | [Official pricing](https://poly.ai/pricing) lists Essentials $49/month (250 minutes then $0.30/min), Plus $199 (1,000 then $0.25/min), Scale $299/location (1,500/location then $0.20/min), Enterprise custom. Model API 2¢/min + tokens; Platform 9.5¢+/min. Try Free shown on Essentials/Plus/Scale; duration unknown. | Refreshed tiers and usage meters; dollar/cents remain text-only because ISO currency is not explicit. |
| 899 | Replicant | [Official pricing page](https://replicant.com/request-pricing) describes pay-as-you-go pricing, month-to-month or multi-year contracts and agreed business outcomes. No numeric rate is public. | Kept usage-based custom pricing; no third-party estimate imported. |
| 900 | Observe.AI | [Official canonical product information](https://www.observe.ai/llm-info) says pricing is direct enterprise custom, based on deployment scope, AI Agents, conversation volume and channels; no public self-serve tier. | Kept custom quote and documented the pricing drivers. |

## Validation and safeguards

- IDs 891–895 were already present in `pricing-2026-12-official-source-886-895-001.json`; IDs 896–900 were already present in `pricing-2026-12-official-source-896-905-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Growave's stale Entry amount was corrected; currency codes were not inferred from bare dollar symbols.
- Ada's demo, Forethought's Proof of Value, and PolyAI's Try Free labels are not conflated with a general free subscription.
- Decagon and Maven AWS Marketplace offers remain channel-specific private/minimum offers, not universal list prices.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 901–910 against all existing manifests and `features/catalog.json` before source review. Do not repeat 891–900.
