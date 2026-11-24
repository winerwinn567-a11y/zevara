# Zevara legacy-to-Hybrid integration map

Status: migration inventory; implementation is not yet complete.
Target: the existing Hybrid interface in `#root` on Zevara Nine.
Source of truth: the legacy sections and scripts currently present in `index.html`.
Rule: migrate behavior and data, not the legacy page layout or styling. Do not append the old page as a second site.

## Existing structure confirmed in main

- The Hybrid React application is mounted in `#root`.
- The legacy page is still present after the React module as separate sections: `browse`, `how-it-works`, `pricing`, `blog`, `compare`, `quiz`, `alternatives`, `about`, and `newsletter`.
- Legacy JavaScript functions include `setComparison`, `runComparison`, `showQuizResult`, `showAlternatives`, `sendZevaraChat`, and supporting catalog/filter/vendor functions.
- Legacy catalog data is declared as `ZEVARA_TOOLS`; the Hybrid app has its own `rn` catalog. These datasets must be reconciled by stable tool identity, not blindly concatenated.
- The Hybrid currently exposes Browse, Deals, Saved, and Founder/Vendor modes, plus Decision OS / stack-builder functionality.

## Migration map

| Legacy source | Data/behavior to preserve | Hybrid destination |
|---|---|---|
| `ZEVARA_TOOLS` catalog | All tool records, vendor URLs, scores, pricing fields, ratings, pros/cons, alternatives, risk labels, affiliate flags and disclosures | One canonical Browse catalog and tool-detail data model; deduplicate against the Hybrid catalog by slug/vendor |
| `#browse` + `filterTools` | Category filters, search, sorting, tool cards, verified-source counts | Existing Hybrid Browse view and its filters; preserve the full catalog and source-status metadata |
| `#compare`, `setComparison`, `runComparison` | Two-tool selection, side-by-side fields, score/risk comparison, affiliate labels | Hybrid Comparison Hub / comparison flow |
| `#quiz`, `quizAnswer`, `showQuizResult`, `resetQuiz` | All five questions, answer state, budget fallback, ranked top-three recommendations | Hybrid Decision OS / Tool Matcher; retain five-answer matching and explain fallback when no exact budget fit exists |
| `#alternatives`, `findAlt`, `showAlternatives` | Alternative discovery, same-category matching, score ranking, honest non-commission note | Browse tool details and Compare Hub alternative suggestions |
| `#blog` | Existing article cards, guide metadata, review content and article destinations | Hybrid Guides / Articles area; retain existing articles and make the area compatible with Make-published articles |
| `#how-it-works` and methodology content | Ranking explanation, source policy, update cadence, independence statements | Hybrid methodology / trust section, linked from footer and tool scores |
| `#pricing` | Existing plan descriptions and feature limits, if still applicable | Hybrid account/plans area only after checking current product reality; do not invent active paid functionality |
| `#about` | Brand story, editorial approach, author/byline claims | Hybrid About / footer content |
| `#newsletter`, `subscribeNurture` | Offer copy, consent language, submission behavior | Hybrid newsletter component; keep fail-closed until a real endpoint is configured |
| `sendZevaraChat`, `getZevaraReply`, `CHAT_KB` | Assistant knowledge and useful response behavior; safe text rendering | Hybrid Zevara Assistant entry point; preserve truthful limits and prevent HTML injection |
| Legal modals and footer disclosures | Privacy, Terms, Affiliate Disclosure, trademark, financial-advice and country notices | Hybrid footer/legal routes or dialogs; keep disclosures accessible |
| Cookie consent | Consent controls and persisted preference | Hybrid global consent UI; preserve behavior and storage semantics |
| SEO metadata and structured data | Title, description, canonical, OG, JSON-LD, sitemap/robots | Preserve document-level SEO while replacing duplicate legacy page metadata only when verified |

## Acceptance checks before calling the migration complete

1. Hybrid visual design is unchanged at desktop and mobile widths.
2. No legacy page is appended as a second full-page layout.
3. Every legacy catalog record is accounted for: migrated once, intentionally merged as a duplicate, or explicitly documented as retired with a reason.
4. All old interactions have a Hybrid entry point and pass functional tests: search/filter/sort, compare, five-question matcher, alternatives, saved stacks, assistant, newsletter fail-closed state, legal dialogs, cookie consent.
5. Existing article cards remain available and the article area can display Make output without manual HTML editing.
6. Affiliate labels/disclosures and editorial/source-status claims remain accurate.
7. No production/main deployment occurs until preview checks and user review are complete.
