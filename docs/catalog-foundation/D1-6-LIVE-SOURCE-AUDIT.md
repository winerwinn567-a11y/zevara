# D1.6 — Live official-source audit

## Purpose
Run a bounded, zero-cost HTTP access audit across every catalog tool so source discovery is not limited to the 46 legacy pricing URL fields.

## Execution
- Workflow: `.github/workflows/catalog-foundation-tests.yml`
- Triggers: dedicated `work/**` source-audit push, manual dispatch, and weekly schedule.
- The audit fetches each official homepage and any catalog/profile pricing candidate.
- If no pricing page is reachable, it discovers up to three pricing-like links on the homepage and fetches up to two same-host candidates.
- Requests use HTTPS, bounded response sizes, request timeouts, limited concurrency, and no external redirect following.
- The full JSON report is committed to the dedicated `d1-6-audit-reports` branch, not to Main or production data.

## Interpretation
Reachability, title, canonical URL, description, and text samples are source-discovery metadata only. They do not independently verify a price, plan, free tier, trial, usage limit, billing interval, currency, or regional condition. Draft values remain unverified until a reviewer confirms each claim against the vendor page and records the matching evidence reference.

## No-cost and safety limits
- Node built-ins and public-repository GitHub Actions only.
- No paid crawler, external API, Vercel deployment, Supabase writes, or changes to the public product UI.
- The workflow does not infer or publish pricing claims.

## First full-catalog execution — 2026-12-11

The live run processed all 1,250 catalog IDs and persisted the full report at `reports/d1-6-official-source-audit.json` on branch `d1-6-audit-reports`.

| Result | Count |
|---|---:|
| Catalog IDs scanned | 1,250 |
| Unique IDs in report | 1,250 |
| Official homepages reachable | 936 |
| Pricing pages reachable | 749 |
| Homepage reachable but no pricing page reached | 194 |
| No reachable page for the tool | 307 |
| Pricing-like links discovered | 1,419 |
| Tools with at least one pricing text signal | 658 |
| Total extracted pricing text signals | 5,623 |
| Price/amount candidates | 2,029 |
| Billing interval candidates | 1,542 |
| Usage-limit candidates | 983 |
| Custom quote candidates | 506 |
| Free-trial candidates | 398 |
| Free-plan candidates | 165 |

There were 14 fetch-error pages, 2 non-HTML pages, and 38 external redirects that were not followed. Counts for pages are page-level; counts for catalog tools are tool-level.

The report was structurally checked: 1,250 unique catalog IDs, all page destinations HTTPS, and all 5,623 signals remain `candidate_needs_review` with `verified: false`. No extracted price or term was promoted to a verified claim. The 749 reachable pricing pages and 5,623 signals are the evidence-review backlog, not the number of completed profiles.

## Per-tool evidence review queue

Every live scan now also generates `reports/d1-6-pricing-evidence-review-queue.json` on the dedicated `d1-6-audit-reports` branch. It contains exactly one item per catalog ID, groups pricing-page evidence and extracted text signals by tool, preserves the current draft profile state, and marks each field as either `draft_value_needs_independent_review` or `unknown`. Each item includes a next action, so the review backlog can be processed in batches without inventing missing prices or silently promoting candidates.

## Latest full-catalog execution — after batch 007

The latest scan ran against all 1,250 catalog IDs and the 93-profile enrichment inventory. Its report and the per-tool review queue are both retained on `d1-6-audit-reports`.

| Result | Count |
|---|---:|
| Catalog IDs scanned / unique queue items | 1,250 |
| Draft profiles with evidence | 93 |
| Catalog IDs without a draft profile | 1,153 |
| Official homepages reachable | 935 |
| Pricing pages reachable | 748 |
| Homepage reachable but no pricing page reached | 194 |
| No reachable page for the tool | 308 |
| Pricing-like links discovered | 1,415 |
| Tools with at least one pricing text signal | 657 |
| Total extracted pricing text signals | 5,412 |
| Price/amount candidates | 1,958 |
| Billing interval candidates | 1,479 |
| Usage-limit candidates | 946 |
| Custom quote candidates | 485 |
| Free-trial candidates | 385 |
| Free-plan candidates | 159 |

The run recorded 13 fetch-error pages, 2 non-HTML pages and 38 external redirects that were not followed. The review queue assigns every ID a status: 629 tools have candidate signals needing review, 88 have a reachable pricing page but no extracted signal, 188 have a reachable homepage but no pricing page, 304 have no reachable source page, and 41 existing profiles require confirmation. Four additional tools have reachable non-pricing pages, which is why the queue's no-source count is lower than the page-audit no-reachable count.

All 5,412 signals remain `candidate_needs_review` with `verified: false`. These results do not mean 748 profiles are complete: source reachability is not claim verification.
