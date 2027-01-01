# D1.6 official-source reconciliation — IDs 981–990 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten existing academic research, document assistant and writing products. All records were reconciled against `features/catalog.json` and existing enrichment manifests before update.

## Reconciliation — no duplicate profiles

- IDs 981–985 were found in `pricing-2026-12-official-source-976-985-001.json`.
- IDs 986, 988, 989 and 990 were found in `pricing-2026-12-official-source-986-995-001.json`.
- ID 987 (Overleaf) was not in the 986–995 manifest. It was found in the older `pricing-2026-12-official-source-005.json` (scope explicitly includes IDs 535, 987, 1104 and 1161). That existing record was refreshed in place; no new Overleaf profile was created.
- Catalog identity confirmed: 981 SciSpace; 982 Scholarcy; 983 Humata; 984 ChatPDF; 985 AskYourPDF; 986 NotebookLM; 987 Overleaf; 988 Paperpal; 989 Trinka; 990 Jenni.

## Official-source findings

| ID | Product | Current official-source finding | Structured handling |
|---:|---|---|---|
| 981 | SciSpace | [Pricing](https://scispace.com/pricing): Premium $12/month billed annually (regular display $20); Advanced $70/month billed annually (regular $90); Max $160/month billed annually (regular $200). 24-hour money-back guarantee; no ISO currency stated. | Updated annual billing and descriptive price amounts. Did not conflate SciSpace Premium with the separate SciSpace Editor product. Dollar values remain text-only. |
| 982 | Scholarcy | [Pricing](https://www.scholarcy.com/pricing): Free Article Summarizer, monthly subscription and Scholarcy Plus annual option with 25% discount; paid numeric amount is not rendered. Paid plan has a 7-day free trial. Terms permit GBP/EUR/USD depending on customer. | Kept paid amounts/currency unknown. Captured conflict: pricing card says 10 summaries, FAQ says up to one summary/day. Profile remains in_progress. |
| 983 | Humata | [Pricing](https://www.humata.ai/pricing): Free up to 60 pages/month; Expert $9.99/month with 3 users, 500 included pages and $0.02/additional page; Team $49/user/month with 10 users, 5,000 included pages and $0.01/additional page; Enterprise custom. | Refreshed page caps, users and overage units. Dollar symbol not ISO-qualified; numeric paid fields remain null. |
| 984 | ChatPDF | [Official FAQ](https://www.chatpdf.com/): Free permits 2 document analyses/day; ChatPDF Plus offers unlimited document analysis. No paid Plus amount or separate trial duration published in the retrieved official FAQ. | Kept Plus amount unknown; updated free usage cap. |
| 985 | AskYourPDF | [Pricing](https://askyourpdf.com/pricing): Free; Premium $14.99/month or $11.99/month billed yearly; Pro $19.99/month or $14.99/month billed yearly; Enterprise custom. Premium and Pro include a 3-day trial requiring a card. | Updated annual/monthly equivalents, 3-day trial and card requirement. Dollar values remain text-only pending ISO currency evidence. |
| 986 | Gemini Notebook (formerly NotebookLM) | [Google Workspace product page](https://workspace.google.com/intl/en_id/products/gemini-notebook/) confirms the product rename. Higher limits are bundled in qualifying Google Workspace/Google AI plans, not priced as a standalone NotebookLM subscription. | Preserved free access; updated product identity to Gemini Notebook and formerly-known-as NotebookLM. Standalone pricing status held at requires_confirmation; bundle prices not transferred. |
| 987 | Overleaf | [Plans and pricing](https://www.overleaf.com/user/subscription/plans): Free $0/month; Student $8.25/month equivalent ($98/year) or $13/month; Standard $16.75/month equivalent ($199/year) or $25/month; Pro $33.25/month equivalent ($399/year) or $45/month; Organizations for 20+ users contact sales. Yearly option advertises 3+ months free. | Refreshed the existing legacy ID 987 record in place. Student verification required; currency not ISO-qualified. “Try for free instead” CTA is not treated as a timed free trial. |
| 988 | Paperpal | [Pricing](https://paperpal.com/pricing) and [official help article](https://support.paperpal.com/support/solutions/articles/3000126443-what-is-the-price-for-paperpal-paid-subscriptions-): Free $0/month, Prime $12/month equivalent ($144 annual) or $25 monthly; Pro $29/month equivalent ($348 annual) or $59 monthly. Free requires no card; institution trials are sales-arranged. | Updated plan billing and usage context. Dollar values remain text-only; individual Free plan is not a timed trial. |
| 989 | Trinka | [Pricing](https://www.trinka.ai/pricing): Basic free and non-expiring with limited monthly usage; Premium, Premium Plus and Confidential Data plans; Premium Plus includes up to 240 plagiarism/AI-check pages/year; Confidential Data and institutional/team solutions are sales-led. Numeric paid prices are not reliably rendered. | Kept paid amounts unknown; preserved plan distinctions and Basic free status. No trial inferred. |
| 990 | Jenni | [Pricing](https://jenni.ai/pricing): explicitly USD; Free $0/month, Plus $12/month and Pro $29/month. Annual billing toggle; free plan requires no card. | Reconfirmed USD, free tier and monthly amounts. No timed free trial inferred. |

## Validation and safeguards

- Ten existing catalog IDs were updated in place across three existing JSON manifests; no duplicate catalog profile was created.
- Evidence IDs added: `official-pricing-refresh-{981..990}-2026-12-31`, linked to existing plans where applicable.
- ID 987 Overleaf was recovered from the older 005 batch rather than recreated.
- ID 986 product identity now reflects Google's current name Gemini Notebook, retaining NotebookLM as formerly known as; no standalone price inferred from regional Google AI bundle prices.
- Paid numeric amounts were normalized to USD only where the official source explicitly identifies USD (Jenni). Other dollar-symbol prices remain descriptive text.
- All profiles remain `in_progress`; no price claim was promoted to verified. Exact-head CI and schema checks are required before QA-complete. No merge to Main or Production deployment performed.

## Next

Reconcile IDs 991–1000 against all existing manifests and `features/catalog.json` before source review. IDs 991–995 may already be in `pricing-2026-12-official-source-986-995-001.json`; do not repeat them. Find any existing records for 996–1000 and update in place.
