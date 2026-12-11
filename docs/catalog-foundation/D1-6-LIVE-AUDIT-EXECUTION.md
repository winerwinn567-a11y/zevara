# D1.6 live audit execution record

The live source-audit workflow is run from the full-catalog branch and writes its detailed JSON result to the dedicated `d1-6-audit-reports` branch. The audit is designed to cover all catalog IDs, not only records that already have a pricing URL.

Every result distinguishes:
- homepage reachability;
- pricing page reachability;
- pricing-like links discovered on the official homepage;
- extracted text signals that still require review;
- inaccessible, non-HTML, and redirected pages.

No result in this audit is a verified pricing claim by itself. The report preserves source URLs and text context for the next claim-by-claim verification stage.
