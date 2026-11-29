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


## Production source audit — 2026-11-28

Audit target: the Vercel production alias zevara-nine.vercel.app, resolved to the main branch at commit 1c5029e3cd77f11f0da198039930d6264f449fbd. This confirms the source currently deployed; it does not by itself prove every interaction works in a real browser.

### Catalog parity

- Legacy ZEVARA_TOOLS: 51 records.
- Hybrid rn catalog: 53 records.
- All 51 Legacy records were matched into Hybrid by stable slug; no Legacy vendor was missing.
- The important fields were preserved: category, pricing, free-plan flag, ratings/review counts, best-for, descriptions, pros/cons, affiliate flag/URL, Zevara score, risk, alternatives, and G2/Capterra/pricing/features URLs.
- Five value differences were found and reviewed: three equivalent risk-label normalizations (med to medium) and Systeme.io's unrated rating/score values (0 to null). These are intentional semantic normalizations, not missing vendor records.
- Hybrid adds Linear and Superhuman; these are not Legacy losses.

### Source verification coverage

- VERIFIED_SOURCE_CHECKS now contains 255 checks across all 51 Legacy vendors: 245 verified and 10 not found; no records remain in needs_review.
- Systeme.io has five source records: official vendor, G2, Capterra, TrustRadius, and Product Hunt. Product Hunt is marked not_found after a site-restricted search; the other four are verified as product/source matches.
- TrustRadius displays a $27/month starting price while the official Systeme.io pricing page and Capterra/G2 show a $17 Startup plan. Use the official vendor page for pricing and treat TrustRadius pricing as potentially stale.
- The 10 not_found records are explicit source gaps, not failed catalog records. In particular, G2's old Intercom URL now resolves to Fin, a separate AI agent; the catalog G2 link was changed to a search page rather than misattributing Fin reviews to Intercom. TrustRadius has a confirmed Intercom platform listing.

### Feature presence and operating limits

- Decision OS and Saved Stacks are present; Saved Stacks currently use browser localStorage, not a server-backed account sync or backup.
- The five-answer Legacy Tool Matcher, Compare Tools, Browse filters, and Alternatives logic remain in the source.
- Zevara Assistant remains keyword/lookup based, not a connected generative AI assistant. Keep that limitation visible in the UI.
- Newsletter intentionally fails closed because webhookUrl is empty; it must not claim a subscription succeeded or store the email until a real endpoint and consent/unsubscribe flow are configured.
- Privacy, Terms, Affiliate Disclosure, and Methodology are present as legal modals. Their presence is not proof that the text is complete or legally sufficient.

### Legal and trust blockers

- The catalog contains affiliate links for ActiveCampaign and Systeme.io. The Affiliate Disclosure modal names both, but the FAQ structured data previously named only ActiveCampaign. A regression test and correction are included in PR #12.
- The disclosure's jurisdiction line was corrected in the PR to distinguish affiliate-advertising frameworks (US FTC Endorsement Guides, UK CAP Code/ASA, Canada's Competition Act, Australia's Australian Consumer Law) from email-marketing rules such as CASL.
- RESOLVED IN PR #12 (2026-11-30): the operator is identified as Erwin Prasetya, an individual based in Indonesia, and the single confirmed public contact/privacy email is winerwinn567@gmail.com. The Privacy Policy and site contact references now use this address consistently. No registered-company status or street address is claimed.
- The Privacy Policy now identifies the individual operator and confirmed contact, describes Vercel Web Analytics and localStorage, and includes source-backed information about Vercel processing, international processing, retention limits, affiliate destinations, privacy requests, and regulator routes. The lawful basis, project-specific Vercel DPA/subprocessor configuration, exact provider log retention, and US state-law coverage analysis remain unresolved release blockers.
- The old “Accept All / Essential Only” cookie banner was replaced with a factual notice because the current page uses Vercel Web Analytics (which Vercel documents as cookieless) and browser localStorage for requested features. If non-essential device storage or tracking is added later, implement valid prior consent and an equally easy withdrawal mechanism before loading it.
- Unsupported fixed monthly/quarterly update promises in the FAQ, Terms, and Methodology were removed in PR #12; listing-level last-checked timestamps still need to be added so freshness can be audited.

### Current disposition

Catalog data parity is verified by source inspection. Feature presence is verified statically, but browser-level behavior, mobile accessibility, cookie-consent withdrawal, the article view, and full legal sufficiency remain open. This migration must not be marked complete until those checks pass. No production deployment is authorized by this audit.


### Follow-up — operator/contact confirmation (2026-11-30)

- The user explicitly confirmed the operator name: Erwin Prasetya.
- Gmail history and prior merged PRs confirm `winerwinn567@gmail.com` as the public contact address.
- PR #12 now identifies Zevara as an independent website operated by this individual in Indonesia; it does not invent a company registration or street address.
- All previous `hello@zevara.com` and `hello@zevara.app` occurrences in the PR #12 homepage source were replaced. A regression test prevents either old address from returning.
- This resolves only the operator/contact identity blocker. It does not complete the full privacy-law assessment or establish all processor, retention, legal-basis, transfer, and complaint-route details.


### Privacy-policy source review — 2026-11-30

The PR #12 Privacy Policy draft was expanded with facts supported by the deployed source and Vercel's published documentation:

- Vercel Web Analytics uses a request-derived visitor hash and states that it is automatically discarded after 24 hours; the policy now distinguishes this from provider-held aggregated analytics and infrastructure/security logs.
- Vercel's DPA states its primary processing facilities are in the United States and that processing may occur in other countries where Vercel or subprocessors operate. The policy links to Vercel's current DPA and privacy notice instead of inventing a fixed list of all subprocessor countries or claiming Zevara independently negotiated transfer safeguards.
- The policy clarifies that browser localStorage values remain on the visitor's device and that third-party vendor/affiliate destinations operate under their own privacy terms.
- The policy now gives conditional regulator routes for the UK, EU/EEA, Canada, Australia, and California/US states, and explains how to submit a request to the confirmed Zevara contact.
- Regression tests assert these statements and links are present.

Official references reviewed:
- GDPR Article 13: https://eur-lex.europa.eu/eli/reg/2016/679/
- UK ICO right to be informed: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- UK ICO required privacy information: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/
- Canada OPC PIPEDA principles: https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/
- Australia OAIC APP 1: https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information
- California DOJ CCPA notice at collection: https://oag.ca.gov/privacy/ccpa
- Vercel Analytics privacy: https://vercel.com/docs/analytics/privacy-policy
- Vercel DPA: https://vercel.com/legal/dpa
- Vercel Privacy Notice: https://vercel.com/legal/privacy-notice

### Remaining legal release blockers — do not mark compliant

1. The operator must determine and document the lawful basis for each UK/EU personal-data processing purpose (including whether a legitimate-interests assessment is appropriate) before claiming UK/EU GDPR compliance. The privacy notice must then state the actual basis and, where relevant, the specific legitimate interests.
2. Confirm the actual Vercel account/service plan, DPA applicability, enabled subprocessors and transfer safeguards for this project; public DPA language alone does not prove project-specific configuration or contractual status.
3. Confirm Vercel retention settings and any hosting/security-log retention applicable to this project. Do not publish an invented fixed period.
4. Determine whether Zevara meets the thresholds and definitions for each US state privacy statute and California CCPA/CPRA before promising rights or claiming an exemption. Keep rights wording conditional.
5. Confirm whether localStorage is strictly necessary for the visitor-requested Saved Stacks/preferences in each relevant jurisdiction; do not introduce non-essential tracking without required consent.
6. This is a source-backed drafting improvement, not a legal opinion or certification. No production deployment or PR merge is authorized by this update.
