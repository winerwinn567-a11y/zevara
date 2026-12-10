# BENITEZH — Public Feature Audit (2026-12-04)

## Purpose and guardrails

This is an evidence-based inventory to continue the existing Zevara-to-BENITEZH rebrand without rebuilding the product or discarding legacy assets.

- Production aliases currently resolve to the same Vercel production deployment: https://benitezh.vercel.app and https://zevara-nine.vercel.app.
- Deployment last checked: READY, production branch `main`, commit `878abeb6b85fc175a01a951045a79b250dce43bc`.
- GitHub repository currently still exists as `winerwinn567-a11y/zevara` (private). The desired repository rename to `winerwinn567-a11y/benitezh` has NOT been performed.
- Preserve all legacy data, content, vendor links, integrations, chatbot, and newsletter. Do not change chatbot or newsletter without explicit approval.
- Do not restart Make article automation.
- Do not merge to `main`, alter production, or deploy without explicit owner approval.
- A route/page existing is not proof that its capability works end-to-end.

## Audit evidence

The production source file `features/index.html` contains 35 feature definitions. Every feature route had a corresponding local destination in the previous route audit, but the current renderer reveals a major readiness gap:

1. Three features use a catalog-backed local interaction path:
   - AI Semantic Search
   - Conversational Discovery
   - Advanced Comparison Matrix

   This implementation is a limited prototype: it fetches `/features/catalog.json`, performs transparent keyword relevance or two-product comparison, and explicitly warns that legacy data may be outdated. It is not semantic AI, live vendor intelligence, or verified current pricing.

2. The other 32 feature definitions currently fall through to a shared generic workspace template. The template only captures text in the current page/session and explicitly says data integration and decision logic are not live. These must be treated as page-only prototypes, not completed tools.

3. The public feature directory includes 35 entries, while an older open PR tests against a 34-feature taxonomy. Reconcile the taxonomy from the actual current source before changing counts or tests.

4. The 35th capability is Negotiation Intelligence. The feature list should remain the source of truth; do not invent a 34/35 count based on older roadmap documents.

5. The public homepage, feature pages, and catalog still require browser-based mobile/desktop end-to-end QA. A READY Vercel deployment alone does not prove runtime behavior.

## Current feature inventory

| # | Feature | Current code status | Required next step |
|---:|---|---|---|
| 1 | Software Dependency Intelligence | Generic workspace prototype | Connect dependency evidence and impact logic; test real inputs |
| 2 | Vendor Early-Warning System | Generic workspace prototype | Define sourced vendor-change signals and freshness |
| 3 | SaaS Decision Digital Twin | Generic workspace prototype | Connect scenario simulation to evidence-backed inputs |
| 4 | AI Semantic Search | Catalog keyword prototype | Implement/test semantic retrieval or rename honestly until available |
| 5 | Conversational Discovery | Catalog keyword prototype | Implement conversational state and grounded catalog results |
| 6 | AI Personalization | Generic workspace prototype | Add consented preferences and explainable ranking |
| 7 | Smart Recommendations | Generic workspace prototype | Add measurable recommendation logic and evidence |
| 8 | AI Decision Engine | Generic workspace prototype | Connect decision rules, confidence, trade-offs, and evidence |
| 9 | Advanced Comparison Matrix | Catalog comparison prototype | Expand verified comparison fields and multi-product workflow |
| 10 | BENITEZH Intelligence Score | Generic workspace prototype | Publish methodology, weights, evidence, limitations, and tests |
| 11 | Total Cost Calculator | Generic workspace prototype | Implement transparent inputs, formulas, and scenario tests |
| 12 | Feature Gap Analysis | Generic workspace prototype | Compare structured, sourced feature records |
| 13 | Switching Cost Analyzer | Generic workspace prototype | Model migration effort, dependencies, and uncertainty |
| 14 | Price Intelligence | Generic workspace prototype | Add legitimate source collection, timestamps, and change detection |
| 15 | Pricing History | Generic workspace prototype | Store dated observations; do not fabricate historical prices |
| 16 | Plan Recommendation | Generic workspace prototype | Map requirements to published plan constraints |
| 17 | Alternative Intelligence | Generic workspace prototype | Build evidence-based alternatives and substitution criteria |
| 18 | Future Radar (Market Trend Radar) | Generic workspace prototype | Use dated, attributable market signals |
| 19 | Verified Review System | Generic workspace prototype | Define verification evidence and review provenance |
| 20 | Review Fraud Detection | Generic workspace prototype | Risk flags only; validate precision and avoid unsupported accusations |
| 21 | Renewal & Cancellation Planner | Generic workspace prototype | Verify renewal data, reminders, and cancellation instructions |
| 22 | Vendor Change Log | Generic workspace prototype | Connect sourced vendor updates and user-visible history |
| 23 | Security & Privacy Insights | Generic workspace prototype | Evidence-only controls, dates, scope, and explicit unknowns |
| 24 | Source Verification | Generic workspace prototype | Implement URL/source checks, timestamps, and review workflow |
| 25 | Vendor Trust Profile | Generic workspace prototype | Use disclosed, evidence-backed trust indicators |
| 26 | Personal Workspace | Generic workspace prototype | Add secure account persistence and data controls |
| 27 | Smart Saved Stacks | Generic workspace prototype | Integrate existing Saved Stacks implementation; avoid duplicate rebuild |
| 28 | Autonomous Stack Architect | Generic workspace prototype | Build explainable stack composition using compatibility evidence |
| 29 | Workflow Builder | Generic workspace prototype | Treat as later phase; secure credentials and execution before launch |
| 30 | Integration Compatibility Map | Generic workspace prototype | Use explicit vendor/API evidence and freshness |
| 31 | Decision Report Generator | Generic workspace prototype | Reconcile with printable decision-report work in PR #86/#85 |
| 32 | Zero-Lock-in Migration Intelligence | Generic workspace prototype | Integrate existing migration and cutover readiness engines |
| 33 | Evidence Graph & Claim Verification | Generic workspace prototype | Connect claims to source records and provenance |
| 34 | Catalog Quality Audit | Generic workspace prototype | Integrate existing catalog-quality engine and audit data |
| 35 | AI Software Negotiation & Renewal Intelligence | Generic workspace prototype | Define safe negotiation guidance and sourced renewal context |

## Roadmap mapping — 25 strategic capabilities

The 25 capabilities in Notion are strategic candidates, not evidence that all have shipped. Map them to the 35 feature entries rather than creating duplicate menu items:

- AI & discovery: Semantic Search, Conversational Discovery, Personalization, Smart Recommendations, AI Decision Engine.
- Analysis: Advanced Comparison Matrix, Intelligence Score, Total Cost Calculator, Feature Gap Analysis, Switching Cost Analyzer.
- Price & market: Price Intelligence, Pricing History, Plan Recommendation, Alternative Intelligence, Future Radar.
- Trust & security: Verified Review System, Review Fraud Detection, Security & Privacy Insights, Source Verification, Vendor Trust Profile.
- User experience: Personal Workspace, Smart Saved Stacks, Workflow Builder, Integration Compatibility Map, Decision Report Generator.

The extra 10 entries in the 35-feature directory are extensions/specialist modules; they should be classified as extensions, not counted as part of the original 25.

## Existing PRs to reconcile (do not merge blindly)

- PR #85 — feature roadmap fixes and decision report export: draft, mergeable=false; its 34-feature expectation conflicts with current 35-entry directory. Rebase/reconcile before considering.
- PR #81 — marketplace foundation: draft, mergeable=false. Staging-only foundation; not a live transactional marketplace. Keep seller writes and payments disabled until staging, auth, legal, provider, and security checks pass.
- PR #56 — Saved Stacks workspace: draft, mergeable=false. Compare with existing Saved Stacks code and merged PRs #76 and related features before deciding whether any unique changes remain.
- PR #51 — Browse Tools discovery: draft, mergeable=false. Compare against merged catalog work #82, #118, #120, #126 and current production behavior; avoid duplicate implementation.
- PR #12 — privacy/legal audit: draft. Resolve real operator/contact, privacy, consent, and legal gaps; do not invent identity/contact details.
- PR #10 — secure article publishing: do not revive Make automation; owner has stopped Make article automation.
- PR #3 — Hybrid layout: do not continue Hybrid implementation. Newer owner decision is to stop Hybrid work.
- PR #8 — Intelligence & Security Command Center: internal-only; never expose publicly without authentication and real data.
- PR #2 — QA fixes: inspect for unique, still-relevant changes; do not merge stale changes blindly.

Relevant merged work already present in repository history includes #74–#80, #82, #86–#120, #123–#128 (verify exact production inclusion by deployment commit before claiming any specific feature is live).

## Global catalog requirements

The global catalog must preserve existing categories and cover legal B2B and B2C software, SaaS, desktop/web/mobile apps, AI tools, developer/cloud, business, productivity, creative, education, research, security, analytics, commerce, and other eligible categories.

Every listing should have a clearly labeled **Visit Official Website** destination. Affiliate CTAs must be separate, optional, eligible, and disclosed. Distinguish URL present, reachable, and verified official URL. Never invent pricing, features, integrations, scores, reviews, or security claims.

## Business ecosystem and marketplace

The longer-term BENITEZH direction is SaaS-centered Business Work & Commerce:
- WORK: discover and use software/tools.
- SELL: offer software, licenses, templates, and digital products.
- WORK OPPORTUNITIES: offer services and find projects/jobs.
- TRANSACT: cart, checkout, payments, orders, digital delivery, refunds/disputes, seller payout.

This is a staged strategy, not a live feature claim. Marketplace transaction flows require a supported marketplace payment provider, seller verification, rights checks, legal review, fraud controls, buyer protection, refunds/disputes, and end-to-end tests. Do not accept real seller payments until all gates pass.

## Next execution sequence

1. Confirm canonical repository name and ownership. Repository currently remains private as `winerwinn567-a11y/zevara`; the rename operation is not exposed through the connected GitHub actions. Do not create a duplicate repo or copy data.
2. Complete public route/browser audit and remove only duplicate or misleading navigation links, never delete useful legacy code/data.
3. Reconcile PRs #85, #56, #51 against already merged code and current `main`.
4. Prioritize real end-to-end value: catalog/official links, Browse, Compare, Tool Matcher, Alternatives, Saved Stacks, Decision Engine, Total Cost, Trust/Evidence, and renewal tools.
5. Upgrade generic prototype routes in small, tested slices, integrating existing engines instead of duplicating them.
6. Test mobile and desktop, loading/empty/error states, accessibility, source provenance, privacy, and regressions.
7. Only after explicit approval: merge to `main`, confirm Vercel production READY, and verify live URLs.

## Status vocabulary

- Public + E2E verified
- Public + functional but limited
- Public prototype / page-only
- Hidden from navigation pending readiness
- Blocked by data, auth, legal, provider, or security
- Internal-only

Never use "complete", "live monitoring", "verified", "AI-powered", "fraud detection", or "marketplace transactions active" without direct evidence.
