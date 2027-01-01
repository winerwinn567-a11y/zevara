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

## Latest full-catalog execution — after batch 008

The latest scan ran against all 1,250 catalog IDs and the 97-profile enrichment inventory. Its report and the per-tool review queue are retained on `d1-6-audit-reports`.

| Result | Count |
|---|---:|
| Catalog IDs scanned / unique queue items | 1,250 |
| Draft profiles with evidence | 97 |
| Catalog IDs without a draft profile | 1,153 |
| Official homepages reachable | 935 |
| Pricing pages reachable | 749 |
| Homepage reachable but no pricing page reached | 193 |
| No reachable page for the tool | 308 |
| Pricing-like links discovered | 1,416 |
| Tools with at least one pricing text signal | 658 |
| Total extracted pricing text signals | 5,369 |
| Price/amount candidates | 1,942 |
| Billing interval candidates | 1,469 |
| Usage-limit candidates | 935 |
| Custom quote candidates | 484 |
| Free-trial candidates | 381 |
| Free-plan candidates | 158 |

The run recorded 14 fetch-error pages, 2 non-HTML pages and 38 external redirects that were not followed. The review queue assigns every ID a status: 627 tools have candidate signals needing review, 88 have a reachable pricing page but no extracted signal, 187 have a reachable homepage but no pricing page, 304 have no reachable source page, and 44 existing profiles require confirmation. Four additional tools have reachable non-pricing pages, which is why the queue's no-source count is lower than the page-audit no-reachable count.

All 5,369 signals remain `candidate_needs_review` with `verified: false`. These results do not mean 749 profiles are complete: source reachability is not claim verification.


## Batch 009 live source audit trigger

- Trigger a fresh full-catalog official-source audit after batch 009 and the 101-profile fixture update. The generated report and review queue remain internal review artifacts; no candidate is verified or published by this run.


## Batch 010 live source audit trigger

- Trigger a fresh full-catalog audit after the addition of Trello and BambooHR draft profiles. The audit and review queue remain internal evidence-review artifacts; the scan does not verify or publish claims.


## Batch 011 live source audit trigger

- Trigger a fresh full-catalog scan after adding the Power BI, Tableau, Linear and Cursor draft profiles. The report and review queue remain unverified internal review artifacts.


## Batch 012 live source audit trigger

- Trigger a fresh full-catalog scan after adding Squarespace, Discord, Salesforce CRM, Close and Copper draft profiles. The generated report and review queue remain unverified internal review artifacts.


## Batch 013 live source audit trigger

- Trigger a fresh full-catalog scan after adding Attio, folk, Gorgias, Tidio and LiveChat draft profiles. Generated audit/report/queue artifacts remain unverified review data.


## Batch 014 live source audit trigger

- Trigger a fresh full-catalog scan after adding Basecamp, Wrike, Smartsheet, Teamwork and Todoist draft profiles. Audit/report/queue artifacts remain unverified internal review data.


## Batch 015 live source audit trigger

- Trigger a fresh full-catalog scan after adding GitLab, Postman, Docker, Rippling and Deel draft profiles. The generated audit/report/queue artifacts remain unverified internal review data.


## Batch 016 live source audit trigger

- Trigger a fresh full-catalog scan after adding HiBob, Greenhouse, FreshBooks and Ramp, and refreshing the existing Metabase profile. The scan and review queue remain unverified internal artifacts.


## Batch 017 live source audit trigger

- Trigger a fresh full-catalog scan after adding Qlik, Snowflake, Databricks, Looker and Amplitude draft profiles. Audit/report/queue artifacts remain unverified internal review data.


## Batch 018 live source audit trigger

- Trigger a fresh full-catalog scan after adding Mixpanel, PostHog, Fullstory, Pendo and UserTesting draft profiles. Audit/report/queue artifacts remain unverified internal review data.


## Batch 019 live source audit trigger

- Trigger a fresh full-catalog scan after adding Crazy Egg, VWO, Optimizely, LaunchDarkly and Statsig draft profiles. Audit/report/queue artifacts remain unverified internal review data.


## Batch 020 live source audit trigger

- Trigger a fresh full-catalog scan after adding GrowthBook, Flagsmith, Clerk, Auth0 and Okta draft profiles. The generated audit/report/queue remain unverified internal review data.


## Batch 021 live source audit trigger

- Trigger a fresh full-catalog scan after adding WorkOS, Supabase, Neon, MongoDB Atlas and Redis Cloud draft profiles. Audit/report/queue artifacts remain unverified internal review data.


## Batch 022 live source audit trigger

- Trigger a fresh full-catalog scan after adding Wix, WordPress.com, Ghost and Contentful. Sanity remains in its earlier profile record and is not duplicated. Audit/report/queue artifacts remain unverified internal review data.


## Batch 023 live source audit trigger

- Trigger a fresh full-catalog scan after adding Strapi, Storyblok, Builder.io, BigCommerce and Adyen draft profiles. The scan and review queue remain unverified internal review artifacts.


## Batch 024 live source audit trigger

- Trigger a fresh full-catalog scan after adding Paddle, Chargebee, Recurly, Zuora and Lemon Squeezy draft profiles. Audit/report/queue artifacts remain unverified internal review data.

## Full-catalog source audit rerun — 2026-12-29

- Triggered from the latest D1.6 reconciliation branch after the 1,250-profile schema and evidence regression suite passed. This run refreshes reachability and candidate signals for all catalog IDs and rebuilds the one-row-per-tool evidence review queue.
- Report persistence is restricted to `d1-6-audit-reports`; this is not claim-level verification and does not modify Main, Supabase, Vercel Production, or public product data.

## Full-catalog source audit rerun — 2026-12-29

- Trigger a fresh full-catalog scan after the latest official pricing-page rechecks for catalog IDs 351, 354, 360, 369, 383, 456 and 459.
- Rebuild the one-row-per-tool pricing evidence review queue and pricing-gap report for all 1,250 catalog IDs.
- This is source-discovery and queue-refresh work only. Reachability and extracted candidate signals remain unverified; no profile is promoted to verified and no public catalog, Supabase or Production data is changed.

## Full-catalog source audit rerun after claim-level rechecks — 2026-12-29

- Re-run the 1,250-ID official-source scan and evidence review queue after rechecking vendor-owned pricing pages for IDs 351, 360, 369, 383, 456, 459, 477, 479, 481, 482 and 484. ID 354's canonical URL was aligned, but its annual promotion remains held for confirmation.
- The recheck commit uses the project timezone (Asia/Jakarta) for evidence freshness. The pricing-audit tests also use the project-local date instead of a stale fixed test date.
- The audit is a source discovery and reconciliation aid, not independent verification. No profile is marked verified, and no Main, Supabase, Production or public product data is changed.

## Full-catalog source audit rerun after enterprise/redirect reconciliation — 2026-12-29

- Refresh all 1,250 review-queue items after updating iCIMS (455), Collibra (468), Atlan (469), Datafold (472) and Soda (471) using their current official sales/pricing routes. Quote-only records remain amount-unknown; Soda remains requires_confirmation because its /pricing route redirects to the homepage.
- Rebuild the source reachability report and one-row-per-tool review queue. Do not count source reachability or candidate extraction as claim verification.
- No profile is promoted to verified; no Main, Supabase, Production or public catalog data is changed.

## Full-catalog source audit rerun after top-catalog pricing refresh — 2026-12-29

- Refresh all 1,250 profiles after official pricing-page rechecks for ActiveCampaign (1), Mailchimp (2), Kit/ConvertKit (4), Notion (9), monday.com (10), Canva (14), QuickBooks (15), Xero US (16) and Wave (17).
- The audit should preserve configuration-specific prices (contact counts, seats, region, annual/monthly billing), separate list prices from introductory offers, and keep incomplete checkout/eligibility terms explicit.
- The current pricing audit test inventory includes 624 price options after the additional plan-level options were added; no profile is promoted to verified by this source refresh.


## 2026-12-29 profile recheck batch
- Official pricing-page rechecks were added for catalog IDs 1, 2, 6, 8, 9, 12, 16, 17, 20, 21, 22, 32, 38, 41, 42 and 43.
- Numeric claims were updated only where the current vendor page exposed them. Localized AUD/INR/JPY captures were kept separate from US USD claims; dynamic price cards that did not render remain `requires_confirmation`.
- Typeform's current page does not state a fixed-duration free trial; its trial status is now `unknown`, while current response limits and plan prices are recorded.
- Audit test baselines now use stable full-catalog bounds while exact metrics remain in the generated audit report; this prevents legitimate enrichment batches from failing tests solely because counts changed.
- Full-catalog source scan must be refreshed after this batch; independent verification is still separate and no profile is promoted to `verified` by extraction alone.

## Full-catalog source audit rerun after 2026-12-29 profile batch

- Refresh the 1,250-ID source audit and pricing evidence review queue after the latest official-source recheck batch covering catalog IDs 1, 2, 6, 8, 9, 12, 16, 17, 20, 21, 22, 32, 38, 41, 42 and 43.
- Preserve region-specific prices and mark dynamic or non-rendering pricing cards as requires_confirmation; Typeform's fixed-duration trial remains unknown where the current page does not state a duration.
- This refresh does not independently verify claims and must not promote profiles to verified. No Main, Supabase, Production or public catalog write is authorized.

- Catalog workflow now cancels superseded runs on the same branch so only the newest full-catalog audit continues; this avoids duplicate 1,250-ID scans during rapid enrichment batches.

## Authoritative PR #208 source audit snapshot — 2026-12-29

- Run this full-catalog scan from the primary D1.6 branch `work/d1-6-missing-profiles-160-170-20261219` after the parallel PR #209 audit wrote to the shared `d1-6-audit-reports` branch.
- The report-only branch is shared and last-writer-wins; record this run as the authoritative PR #208 snapshot. PR #209 is diverged and its audit snapshot must not be treated as the PR #208 branch state.
- Preserve the 1,250-ID review queue. Extracted candidate signals remain unverified and no profile is promoted to `verified` by this scan.

## Full-catalog source audit rerun after latest pricing reconciliations — 2026-12-29

- Refresh all 1,250 profile queue items after the Mailchimp (ID 2) offer/trial reconciliation, Systeme.io (ID 51) US locale and annual-price confirmation, and Microsoft 365 Copilot Business (ID 60) current annual/monthly pricing and trial recheck.
- Preserve explicit locale separation: Systeme.io US English monthly/annual rates are confirmed; Microsoft Copilot's USD 18 annual offer remains requires_confirmation until duration/eligibility is stated; Mailchimp Essentials/Standard 10,000+ contact offer values remain held because the default 500-contact selector conflicts with the eligibility text.
- No profile is promoted to verified by this source refresh; candidate extraction remains unverified and no Main, Supabase or Production write is authorized.


## Full-catalog audit trigger after live source review batch 002 — 2026-12-29

- Batch 002 completed 100 distinct vendor-owned pricing/plans pages with 100 HTTP 200 responses and no failed, cancelled, or HTTP-error requests.
- Trigger a fresh 1,250-ID official-source audit and rebuild the one-item-per-tool evidence review queue against the latest branch data, including batch 002 and subsequent profile refreshes.
- Persist only to `d1-6-audit-reports`. Treat candidate extraction and same-URL matching as review assistance, not independent claim verification. Do not promote any profile to `verified`, merge Main, write Supabase, or deploy Production.


## Full-catalog source audit trigger — 2026-12-30

- Request a fresh full-catalog scan from the current D1.6 reconciliation branch after reconciling existing evidence batches and correcting the exact-head record.
- This trigger refreshes the official-source reachability report and the per-tool evidence review queue for all 1,250 catalog IDs. It does not independently verify pricing claims or promote any profile to verified.
- Persist generated reports only on `d1-6-audit-reports`; do not modify Main, Supabase, Vercel Production, or public catalog data.


## Source audit retry after branch concurrency — 2026-12-30

- The previous source-audit run was cancelled when a newer D1.6 commit arrived on this branch; its catalog test stage had passed, but the live scan and queue persistence did not finish.
- Retry the full 1,250-ID official-source scan and rebuild the per-tool evidence review queue from the current branch head. Persist reports only to `d1-6-audit-reports`.
- This is discovery/queue refresh only. Do not mark claims verified or change Main, Supabase, Vercel Production, or public catalog data.
