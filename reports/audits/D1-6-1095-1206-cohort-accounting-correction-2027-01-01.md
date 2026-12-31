# D1.6 correction — reconciliation of the 1095–1206 cohort accounting

Date: 2027-01-01
PR: #208
Scope: reconcile the 100-ID cohort manifest against the profile-update table and the two source-context follow-up reports already present on this branch.

## Verified accounting

The cohort manifest contains exactly 100 unique selected catalog IDs when its table is bounded to the manifest section.

The previous report's heading and accounting text were inconsistent with its own later rows. A row-level recount of the complete profile-update table finds **71 unique profile IDs**, not 69. The two follow-up source-context reports contain **29 unique IDs** (10 + 19). The sets are disjoint, and together they cover all 100 selected IDs exactly once:

- 71 IDs: profile records updated in place in the existing enrichment manifests.
- 29 IDs: official-source context reviewed and recorded, but no profile JSON update was made by those two context reports.
- 100/100 unique cohort IDs accounted for; 0 unaccounted IDs; 0 overlap between the 71 update rows and 29 context-only rows.

The 29 context-only IDs are:
1107, 1124, 1176, 1177, 1179, 1180, 1181, 1182, 1183, 1185, 1186, 1187, 1189, 1190, 1191, 1192, 1193, 1194, 1195, 1196, 1197, 1198, 1199, 1200, 1201, 1202, 1203, 1204, 1206.

## Corrections to prior wording

- The heading "Official-source findings and profile updates completed (69/100)" is stale; the complete update table contains 71 unique IDs after the additional 1114–1123 rows.
- The statement "31 selected profiles remain for source-context review" is stale; 29 are covered by the two follow-up source-context reports.
- The final sentence "Continue the remaining 84 profiles from this exact cohort" is incorrect and must not be used as a worklist. The 100-ID cohort is fully accounted for; there are no 84 remaining IDs in this cohort.
- The 29 context-only records are research-triage coverage, not completed structured profile updates or independent claim verification. They remain in_progress unless separately reconciled in their actual profile manifests.

## No-repeat instruction

Do not restart the 1095–1206 100-ID cohort, the 71 profile-update rows, or the 29 context-only source checks. Any future work on these IDs must be a narrowly scoped follow-up to a documented unresolved field, using existing captures and manifests first.

No profile JSON was changed by this correction. No claim was promoted to verified. No Main merge, Production deployment, paid service, or paid upgrade was performed. PR #208 remains Draft and unmerged.
