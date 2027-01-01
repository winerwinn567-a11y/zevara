# D1.6 full-catalog source audit trigger — after IDs 1207–1218 refresh

Date: 2027-01-01  
Trigger reason: material profile/evidence changes in the 1207–1218 cohort.  
Data commit: `058b6a057603c17b72222394c019ee1f9f1ed619`  
QA correction commit: `5d0731f85f14174561ac6a668c80f172d762a502`

This marker intentionally triggers the repository's existing full-catalog official-source audit and evidence-review queue rebuild. The profile changes are substantive and affect current pricing/trial evidence, so the prior 2026-12-31 queue snapshot must not be treated as current for the changed records.

Scope of changed profile records: IDs 1207, 1208, 1209, 1210, 1211, 1212, 1215, 1216, 1217 and 1218. IDs 1213 and 1214 were not re-fetched or rewritten because their exact canonical pricing URLs are already covered by the existing Eventbrite ID 918 and RingCentral Events ID 929 reports. Bettermode IDs 1208 and 1210 share one current product/source.

Important dispositions retained:
- Passionfroot ID 1218 remains `requires_confirmation` due to conflicting official 2% and 5% creator-sourced transaction-fee statements.
- Geneva ID 1211 remains `not_public` with numeric price and trial terms unknown.
- EasyWebinar ID 1215 has a current time-limited annual offer and separate three-month monthly promotion; its seven-day trial requires a card. The prior Dec 22 expiry was superseded.
- No profile was promoted to `verified`; all changed records remain `in_progress`.

Do not repeat the vendor-page reviews documented in `D1-6-official-source-review-1207-1218-2027-01-01.md`. Use the refreshed audit/queue only to update the next non-overlapping worklist and exact unresolved claims.
