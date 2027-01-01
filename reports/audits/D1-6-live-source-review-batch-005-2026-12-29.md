# D1.6 live official-source capture — batch 005 (2026-12-29)

## Execution result

- Batch: `job_f4f1d940557879b55ff4644f`
- Scope: 100 unique existing profiles, selected from the previously unreviewed 826–925 and 986–1045 cohorts. The selection excludes the exact 15 IDs already handled by live-source batch 003 and all IDs from batches 001, 002 and 004.
- Operations: 99/100 completed; 1 failed due to DNS resolution for PlayHT (ID 1041). Zero HTTP error responses, zero cancellations, zero duplicates.
- Retry: a single retry for PlayHT (ID 1041) also failed with DNS resolution; no credit was billed for the failed retry. Keep existing pricing status unchanged and retry only after confirming the canonical vendor URL/DNS.
- Usage: 95.30 existing credits billed for the 100-operation batch; no purchase, subscription or upgrade.
- No profile JSON was changed and no profile was promoted to `verified`. Successful page capture is not independent claim verification.

## Exact selected catalog IDs

```text
826, 827, 836, 837, 838, 839, 846, 847, 848, 849,
850, 851, 854, 855, 856, 857, 858, 860, 861, 863,
864, 865, 869, 870, 877, 880, 882, 883, 884, 886,
887, 888, 889, 890, 891, 892, 894, 898, 899, 901,
906, 907, 908, 909, 910, 912, 913, 914, 915, 916,
917, 918, 919, 920, 921, 922, 923, 924, 925, 986,
988, 989, 990, 991, 992, 994, 996, 997, 998, 999,
1000, 1001, 1002, 1004, 1006, 1008, 1009, 1010, 1011, 1013,
1014, 1015, 1016, 1017, 1018, 1019, 1020, 1021, 1023, 1025,
1026, 1027, 1028, 1029, 1030, 1041, 1042, 1043, 1044, 1045
```

## Reconciliation rules

- Use the exact vendor-owned URL already stored in each selected profile; preserve its region, currency, billing cadence and product identity.
- Do not turn a captured sales/demo page into a numeric rate card.
- Do not store a limited-time offer as a standard recurring price; capture renewal price and promotion eligibility separately.
- Do not infer free-plan or trial availability from a CTA alone. Confirm the trial length, card requirement and eligibility from the source text.
- Keep usage-based fees, implementation charges, payment processing, per-seat/per-location costs and add-ons separate from subscription list prices.
- ID 1041 PlayHT remains unrefreshed because both scrape attempts failed DNS resolution.

## Release and evidence state

- No profile is independently verified by this batch.
- PR #208 remains Draft/unmerged. No Main merge, Supabase write or Production deployment.
- Production remains on Main `92c2af33298c07dbe1b366b46ff462e90360e17e`.
- Next: reconcile the 99 successful captures against existing profile JSON, then retry PlayHT only after validating its canonical URL. Exclude all 100 selected IDs from future batches.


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
