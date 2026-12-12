# D1.6 full-catalog refresh trigger

This branch exists to execute the current Main version of the D1.6 source-audit workflow against all catalog IDs. The workflow must regenerate both:

- `reports/d1-6-official-source-audit.json`
- `reports/d1-6-pricing-evidence-review-queue.json`

The queue must be generated from the same audit run, not copied from an earlier scan. Acceptance requires exactly one queue item for each of the 1,250 catalog IDs and every extracted signal to remain unverified until claim-level review.
