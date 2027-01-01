# D1.6 official-source reconciliation — IDs 741–750 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing legal practice-management and eDiscovery profiles. Current official vendor pricing, help and product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 741–745 already existed in `pricing-2026-12-official-source-736-745-001.json`.
- IDs 746–750 already existed in `pricing-2026-12-official-source-746-755-001.json`.
- ID 741 already had current official evidence dated 2026-12-30; no duplicate evidence was added.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 741 | Litify | [Official contact](https://www.litify.com/contact) remains demo-led with no vendor rate card. Salesforce AppExchange separately displays a starting amount of $200/user/month, but currency, contract terms and universal availability are not explicit. | Retain requires_confirmation; marketplace amount is channel-specific, not a universal vendor rate. |
| 742 | Docketwise | [Official pricing](https://www.docketwise.com/pricing/) lists Basic $80/user/month annual or $90 monthly; Pro $100/$120; Advanced $120/$140. Annual billing 15% discount; eligible 501(c)(3) nonprofits get another 18.5%. Current page shows Try for Free on Advanced only; duration/card requirement unstated. | Reconfirmed prices and limited trial scope; no global currency inferred. |
| 743 | Actionstep | [Official pricing](https://www.actionstep.com/pricing/) lists Foundation, Connection, Performance and Intelligence; features vary by region, annual commitment and per-user pricing plus implementation; all quote-led. Separate New Zealand implementation quote page starts around $3,000, which is not a global license price. | Retain custom quote and regional implementation caveat. |
| 744 | LEAP Legal Software | [Official US pricing](https://www.leaplegalsoftware.com/us/pricing/) confirms one per-user subscription for case management, document automation, legal accounting, billing and AI; one-time implementation may apply; third-party integrations may be separate. No public numeric rate. | Retain per-user custom quote; no amount inferred. |
| 745 | Rocket Matter | [Official pricing](https://www.rocketmatter.com/pricing/) plan table lists Essentials $59, Pro $95, Premier $115 and Elite $145/user/month annual-billed, but the same page FAQ says plans start at $49. All plans have a free trial without a card; duration unstated. CRM Core $39/user/month annual; Enterprise CRM $147/month for up to 3 users plus $399 setup. | Set requires_confirmation due $49 FAQ vs $59 table; retain no-card trial and separate CRM add-ons. |
| 746 | CosmoLex | [Official pricing](https://www.cosmolex.com/pricing/) lists Launch $49, Core $99 and Pro $129/user/month; annual billing saves $120/user. [Official support](https://kb.cosmolex.com/knowledge-base/articles/subscription-management/start-a-free-trial.htm) confirms a 10-day full-access trial with no card. | Reconfirmed plans and structured 10-day no-card trial. |
| 747 | CARET Legal | [Official pricing](https://caretlegal.com/pricing/) lists Enterprise $79, Enterprise Plus $99 and Enterprise Insights $119/user/month billed annually, plus one-time implementation. All tiers show Start free trial; duration/card requirement unstated. | Reconfirmed per-user pricing and trial availability; no duration inferred. |
| 748 | Relativity | [Official Relativity aiR pricing](https://www.relativity.com/platform/pricing/) supports pay-as-you-go or one-/three-year commitments. AI capabilities are included with committed data volume; no separate AI license or per-user fee. Quote required. | Retain data-volume quote model; record product rebrand to Relativity aiR. |
| 749 | Everlaw | [Official pricing](https://www.everlaw.com/pricing-b/) prices case or annual platform subscriptions by hosted data volume and usage, with unlimited users/uploads/processing/productions. Single-document AI and Writing Assistant included; batch AI consumes credits. No public per-GB rate. | Retain data-volume model and separate included AI from credit-metered batch AI. |
| 750 | DISCO | [Official platform pricing](https://csdisco.com/offerings/platform/pricing) confirms per-GB hosting/processed-data pricing, unlimited Cecilia AI and core tools, no separate ingest/processing/user fees; quote required. DISCO Request reached End of Sale on June 15, 2026. | Retain per-GB quote model and preserve legacy product end-of-sale status. |

## Batch disposition
- IDs 741–750: 10/10 existing records reconciled; no duplicate records created.
- ID 741 already had current evidence; IDs 742–750 received refreshed official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 751–760 against the existing 746–755 and 756–765 batch manifests and prior reports before any source pass. Do not recreate IDs 751–755 already present in the 746–755 batch.
