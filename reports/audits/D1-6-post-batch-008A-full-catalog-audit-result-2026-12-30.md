# D1.6 post-Batch 008A full-catalog audit result

Date: 2026-12-30
Workflow: GitHub Actions run `52607155056` (Catalog foundation tests)
Audited branch head: `7a67bea8dbe91ce1d9320d688c4ae5445ac95cf9`

## Workflow result

All workflow steps completed successfully:
1. Repository checkout — success.
2. Catalog and engine tests — success.
3. D1.6 live official-source audit — success.
4. Per-tool pricing evidence review queue build — success.
5. Persist audit report and queue to `d1-6-audit-reports` — success.

## Refreshed full-catalog results

- Catalog: 1,250/1,250 profiles mapped; 0 unprofiled.
- Candidate signals needing review: 702 profiles.
- Profiles with matched evidence pending independent review: 35.
- Matched signals pending independent review: 2,081.
- Unmatched candidate signals: 4,209.
- Pricing pages reachable but without extracted signals: 115.
- Homepage-only profiles needing pricing-source discovery: 78.
- No reachable source: 155.
- Requires confirmation: 165.
- Candidate evidence pages: 970.
- Total candidate signals: 6,290.
- Source claims verified by automated audit: `false`.

Source reachability:
- Homepage reachable: 934.
- Pricing page reachable: 948.
- Homepage-only: 104.
- No reachable page: 198.
- Fetch errors: 26.
- External redirects: 53.
- Discovered pricing links: 1,418.
- Vendors with pricing signals: 824.

## Batch 008A queue impact

The nine updated profiles now appear in the refreshed queue with evidence matches, but remain pending review:
- Typst (1145): 2 matched / 10 unmatched; requires confirmation.
- Visme (1155): 8 matched / 6 unmatched.
- InVideo (1160): 4 matched / 10 unmatched.
- Pictory (1161): 8 matched / 9 unmatched; requires confirmation.
- Activepieces (1178): 9 matched / 8 unmatched.
- Podia (1205): 8 matched / 8 unmatched.
- Icons8 (1245): 6 matched / 3 unmatched.
- The Noun Project (1246): 5 matched / 3 unmatched.
- Font Awesome (1247): 7 matched / 11 unmatched.

## Important limitations

The refreshed queue is a new result from the successful workflow. Its generated timestamp is `2026-12-29T20:29:44.505Z` (UTC), corresponding to the Dec 30 local work session. The prior queue snapshot must not be used for current counts.

No profiles were marked verified by this audit. Matched evidence is not independent review, and unmatched signals remain open. D1.6 is not complete. No merge to Main or Production deployment was performed.
