# D1.6 official-source pricing refresh — IDs 1071–1080 (2026-12-31)

**Scope:** Reconciled IDs 1071–1080 against the latest generated 1,250-profile review queue and existing manifests. All ten IDs already had profile records. No duplicate profiles were created.

## Prior completed work — ID 1071 not repeated

- Saleor (1071) was already refreshed on 2026-12-31 in `D1-6-pricing-profiles-101-120.json`, with official pricing and product evidence, trial-status evidence and a structured trial object. It was inspected and left unchanged.

## New official-source refreshes

| ID | Product | Official-source finding | Data treatment |
|---:|---|---|---|
| 1072 | Medusa | [Pricing](https://medusajs.com/pricing): Medusa Cloud Develop from $29/month, Launch $99/month, Scale $299/month, Enterprise custom. [Cloud FAQ](https://docs.medusajs.com/cloud/faq): self-hosted core is MIT-licensed/free except RBAC/SSO; free trial only in select regions, payment details required, billing starts after trial. | Kept dollar prices text-only because no ISO currency is explicit. Separated free self-hosted software from paid Cloud. Trial scope/region and payment requirement recorded; duration remains unknown. |
| 1073 | Vendure | [Official pricing](https://vendure.io/pricing): Starter €199/month, Growth €599/month, Scale €2,499/month; 12-month term billed monthly, excluding VAT. 30-day trial, no card. [Enterprise](https://vendure.io/enterprise): minimum annual licence budget €60,000/year excl. VAT. | Normalized EUR. Recorded exact tiers, terms, trial and Enterprise minimum as custom quote rather than fixed package price. Free Framework kept separate. |
| 1074 | Documenso | [Official pricing](https://documenso.com/pricing): Hosted Free (5 docs/month); Individual $25/month or $300/year; Teams $40/month or $480/year (5 users, extra users $8/month); Platform $250/month or $3,000/year. Self-hosted Community free; Business/Enterprise separately licensed. | Dollar symbols remain unnormalized because ISO currency is not explicit. Hosted and self-hosted tiers separated. Free forever is not classified as a timed trial. |
| 1075 | DocuSeal | [Official pricing](https://www.docuseal.com/pricing): Cloud Basic free; Cloud Pro $20/user/month; On-premises Open Source free; On-premises Pro $20/user/month; production API/embedded signing $0.20/document; sandbox API free. Other usage fees include 4% payment processing and ID/QeS verification fees. | Kept dollar amounts text-only because ISO currency is not explicit. Added API usage as a separate plan/usage basis. No timed trial inferred. |
| 1076 | Spellbook | [Official pricing](https://spellbook.com/pricing): custom quote; seven-day trial advertised. Product scope and trial inclusions are confirmed by the vendor; larger organizations may request an extended trial. | No public price/currency inferred. Trial duration set to 7 days; card requirement and exact feature scope remain unknown. |
| 1077 | Moodle | [MoodleCloud plans](https://www.moodlecloud.com/standard-plans/): Starter (50 users/2 GB), Mini (100/5 GB), Small (200/10 GB), Medium (500/40 GB), Standard (750/100 GB), all annual. Page states billing is in AUD, but the current localized capture displays INR amounts, so exact AUD amounts are held for confirmation. Starter trial is free, no card; duration unstated. | Preserved free self-hosted Moodle LMS separately from MoodleCloud. Removed stale numeric AUD assumptions; all hosted numeric prices remain null pending a canonical AUD price display. Pricing status remains requires_confirmation. |
| 1078 | Open edX | [Official Get Started](https://openedx.org/get-started/) and [official FAQ](https://openedx.org/faq/is-the-open-edx-platform-free-to-use/): no software licence fees; open-source platform. Hosting, infrastructure, maintenance, support and customization are the operator's or independent provider's responsibility. | Resolved previous ambiguity by separating free Open edX software from third-party provider services. Pricing page remains null/not public; no third-party partner fee attributed to Open edX. Temporary sandbox is evaluation, not a paid-plan trial. |
| 1079 | Teachfloor | [Official LMS pricing](https://www.teachfloor.com/pricing): Startup from $89/month; Full Features custom; free trial available. Startup up to 50 seats, unlimited courses, 10 GB storage; Full Features seat count plan-dependent, 200 GB storage. | Dollar symbol remains unnormalized; trial duration/card terms unknown. Removed stale Studio plan rows from the core LMS profile; Teachfloor Studio is a separately presented product family. No permanent free LMS tier. |
| 1080 | Keeper | [Official pricing](https://www.keepersecurity.com/pricing/business-and-enterprise.html) confirms trials for Business, Enterprise and KeeperPAM. [Official November 2026 blog](https://www.keepersecurity.com/blog/2026/11/19/what-is-keeper-security/) lists Business Starter $2/user/month (5–10 users) and Business $3.75/user/month (11+), billed annually; Enterprise/KeeperPAM custom. | Dollar symbols remain unnormalized because ISO currency is not explicit. Trial duration/card requirements remain unknown. Free trial is separate from a permanent free plan (none confirmed). |

## Existing manifest updates

- `reports/enrichment-batches/pricing-2026-12-official-source-1066-1075-001.json`: IDs 1072–1075 updated in place.
- `reports/enrichment-batches/pricing-2026-12-official-source-1076-1085-001.json`: IDs 1076–1080 updated in place.
- ID 1071 was verified as already refreshed and left untouched.
- Evidence references were linked to plan entries and applicable trial/free-plan fields; structured `trialDetails` objects retained for yes/no states.
- All nine newly refreshed records remain `in_progress`; no profile was promoted to verified.

## QA cautions

- No ISO currency inferred from ambiguous dollar symbols for Medusa, Documenso, DocuSeal, Teachfloor or Keeper.
- MoodleCloud is held because the page's localized display currency conflicts with its stated AUD billing currency.
- Open edX provider/partner fees are not Open edX licence prices.
- Teachfloor Studio is not merged into the core Teachfloor LMS plans.
- Free plan, free trial, temporary sandbox, refund guarantee and custom quote remain distinct.
- Exact-head schema, regression and full-catalog audit must pass before acceptance.


## Schema QA corrections — 2026-12-31

The first catalog test run on the initial 1071–1080 trigger head found nine errors:
- Free-plan rows with numeric zero and no ISO currency code (Documenso 1074, DocuSeal 1075, Moodle 1077 and Open edX 1078). These are now represented as free-plan text with `price=null` where currency is not explicit.
- Structured no-trial states without an evidence reference (1074, 1075, 1078). The existing official evidence IDs are now attached to each `trialDetails` object.
- Open edX's self-managed software is free, but it has no official pricing page. Its pricing profile now has no fabricated pricing-plan rows and remains `not_public`; free-software status is backed by official product/FAQ evidence.
- Moodle's self-hosted free LMS was removed from the MoodleCloud plan table and remains supported through the product-level free-plan evidence. MoodleCloud paid amounts remain held because localized display and stated AUD billing do not expose a consistent canonical amount.
- Free-plan status for Spellbook (no free plan), Teachfloor (no permanent free LMS plan) and Keeper (no permanent free business plan) now has field-level evidence references.

No paid amount or currency was invented. Exact-head catalog tests must pass before the full source audit is rerun.


## No-trial evidence-reference correction — 2026-12-31

- The next validator run identified a schema requirement: `freeTrialEvidenceRefs` must contain a source ID even when the vendor's status is explicitly `no`.
- Added official-source evidence references to the no-trial status for Documenso (1074), DocuSeal (1075) and Open edX (1078). Trial state remains `no`; no trial was invented.
- No prices, currency, plan terms or lifecycle status were changed.
