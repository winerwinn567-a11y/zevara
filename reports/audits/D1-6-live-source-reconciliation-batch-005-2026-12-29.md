# D1.6 live official-source reconciliation — Batch 005
Date: 2026-12-29

## Scope and capture outcome

- Firecrawl batch: `job_f4f1d940557879b55ff4644f`.
- 100 distinct, non-overlapping catalog IDs were selected from the Batch 005 manifest.
- 99 official vendor pages returned HTTP 200 and were available for field-level review.
- PlayHT (catalog ID 1041) failed DNS resolution on the initial attempt and the one retry; no pricing claims were changed for it.
- The batch is a source-capture/reconciliation pass, not 100 independently verified profiles. All edited profiles remain `in_progress`; no `verified` state was assigned.

## Field-level profile changes

The following 11 records were updated only where the 2026-12-29 captured official page supported a current change or a previously missing field:

| Catalog ID | Product | Reconciliation |
| --- | --- | --- |
| 846 | Little Hotelier | Added the displayed USD starting prices: Basics $39/month plus 1% booking fee; Pro $179/month with a displayed three-month-free offer. Preserved room/property variability and held generic trial duration as unknown. |
| 850 | SiteMinder | Replaced the older AUD-only capture with the current page's explicit USD display: SiteMinder $135/property/month and SiteMinder Plus $179/property/month; groups/chains remain custom quote. Trial duration was not reconfirmed. |
| 855 | Remote | Added Contractor Management from $29/contractor/month; retained EOR $599 and Global Payroll $19 starting prices. |
| 882 | LoyaltyLion | Replaced the unsupported unknown-only record with Classic displayed at $199/month for 500 orders; Advanced and Plus remain custom priced. Currency is not normalized because the page does not state an ISO code. |
| 886 | Loop Returns | Updated current page plan list to eligibility-based Checkout+ Free and Returns from $340/month for up to 1,000 returns/year. Removed older Starter/Premium tracking prices from the current-plan list because they are not shown on the current captured page. |
| 887 | ReturnLogic | Updated to Usage Based with no subscription/platform fee and $3.90–$0.25 per return; Enterprise remains custom. Removed the older $299/month subscription tier because it is absent from the current captured page. |
| 891 | Growave | Updated Entry from the old $15 display to $49/month; Growth $199 and Plus $499/month; recorded the 14-day trial and order overage terms. Currency remains descriptive. |
| 917 | Twilio Flex | Added the existing-account trial of 30 free active-user months, alongside the 5,000-hour new-account trial; clarified separate Twilio primitive usage charges. |
| 925 | Demio | Updated the captured annual-billing display to Starter $45/month and Growth $80/host/month; Premium remains tied to prior evidence pending a direct full-page recheck. |
| 1016 | Tavily | Refreshed the 1,000-credit/month no-card Researcher tier, $0.008/credit pay-as-you-go display and configurable Project display at $30/month; recorded startup/student eligibility separately. |
| 1043 | LALAL.AI | Added the current 30% annual-billing promotion: Lite $5.25/month ($63/year) and Pro $10.50/month ($126/year), without inferring currency or expiry. |

## Captures reviewed without rewriting claims

Other successful captures were compared against existing profile records. No profile was rewritten where the visible current page matched the recorded terms, showed no public amount, only exposed a quote/demo route, or did not provide enough context to resolve a claim safely. Examples include Travefy (836), TravelJoy (837), Checkfront (839), Lodgify (849), Justworks (851), OnPay (854), Papaya Global (858), Paycom (870), Trustpilot Business (877), Okendo (880), Smile.io (883), Rivo (884), Nosto (888), Bloomreach (889), PolyAI (898), Medallia (906), InMoment (907), Birdeye (908), Podium (909), Talkdesk (915), Eventbrite Organizer (918), Bizzabo (920), and Airmeet (922).

## Evidence and QA rules

- New evidence records are dated 2026-12-29 and point to the official vendor pricing page captured in this batch.
- Currency codes were not inferred from a bare dollar symbol.
- Region, per-user/per-property billing, usage fees, annual prepayment, eligibility and promotion terms were kept distinct.
- A page capture is not independent claim verification. No profile was marked `verified`.
- No Main merge, Production deployment, Supabase write or live catalog mutation was performed.
- The failed PlayHT capture remains unresolved; no claim was invented from a failed DNS lookup.

## Next work

Continue only with source IDs not already covered by historical batches or this batch. For each successful capture, compare exact current profile fields before editing; do not refresh matching records just to increase counts. Recheck the latest PR CI and Vercel Preview for the exact final head before considering any release gate.


## Anti-duplication correction — 29 December 2026

A post-run comparison against the full ID table in live-source batch 003 found that the original selection note above was incomplete: **33 of the 100 Batch 005 IDs overlap batch 003**. The 33 repeated IDs are: 986, 988, 989, 990, 991, 994, 996, 997, 998, 1001, 1002, 1008, 1009, 1010, 1011, 1013, 1015, 1016, 1017, 1018, 1020, 1021, 1023, 1025, 1026, 1027, 1028, 1029, 1030, 1042, 1043, 1044, 1045.

Corrected accounting:
- 100 IDs were distinct within Batch 005 itself.
- 33 IDs were previously captured in batch 003; they are repeat captures and must not count as new source coverage.
- 67 IDs were new relative to batches 001–004.
- Of the 67 new IDs, 66 captured successfully and PlayHT ID 1041 failed DNS. Overall operation result remains 99 successful captures and 1 DNS failure.
- Across batches 001–005, unique source-review coverage is 396 catalog IDs (29 + 100 + 100 + 100 + 100 − 33), before accounting for other non-batch historical work. Do not use the original "100 non-overlapping" statement for progress reporting.
- The 11 profile field updates listed in the separate reconciliation report remain valid; two updates (Tavily 1016 and LALAL.AI 1043) are from the repeated portion of the batch. They are source corrections, not new coverage.

This correction supersedes the earlier claim that batch 005 was fully non-overlapping. Future selection must use the complete source-ID lists from every batch report, not only the IDs that received profile JSON edits.
