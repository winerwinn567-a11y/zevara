# BENITEZH catalog integrity audit — 2026-12-02

## Scope
Audit of the 51 legacy records retained in the original 1000-record catalog, plus 1,199 additional catalog records currently on this feature branch.

## Findings
- Legacy catalog records inspected: **51**.
- Records marked `needs_review`: **51 / 51**.
- Legacy records with at least one recorded official source reference: **51 / 51**.
- Legacy records promoted to `verified`: **0 / 51**; dated source-check references are not equivalent to full verification.
- Records with a current price verification status: all are `unverified`.
- Records must not be promoted to `verified` based only on a plausible-looking URL or a known product name.
- Several legacy pricing/features URLs are generic path assumptions and require direct vendor-page checks before they are relied upon.
- Existing numeric `price` values are historical/unverified. Browse Tools currently does not render these prices and displays a clear editorial-verification notice; keep that safeguard.
- The audit does not establish that all products remain active, that each pricing/features URL resolves, or that historical prices are current.

## Required remediation
1. Visit each official product site and confirm product identity, active status, and correct canonical domain.
2. Check pricing and feature pages independently; use `null` where a current vendor page cannot be established.
3. Record dated official sources for product identity, pricing, and material feature claims separately.
4. Confirm country/region availability for the USA, UK, Canada, and Australia where relevant.
5. Check duplicate identities by normalized product name, canonical domain, and product identity before ingestion.
6. Keep `needs_review` until the evidence threshold in the catalog contract is met.
7. Do not publish unverified prices, ratings, BENITEZH scores, testimonials, or unsupported comparisons.

## Current catalog on feature branch
The main branch previously contained 1,000 catalog entries. This feature branch now contains 1,250 entries: 51 legacy records plus 1,199 additional candidate records. The 1,199 additional candidate records remain `needs_review`; no pricing, ratings, or BENITEZH score claims are populated. Official product pages are recorded as candidate identity sources, but these entries are not fully verified for pricing, regional availability, or all feature claims.

Official source references or official brand-transition evidence have now been added to all 51 of the 51 legacy products: ActiveCampaign, Mailchimp, Brevo, ConvertKit/Kit, Klaviyo, HubSpot, Pipedrive, Zoho CRM, Notion, Monday.com, Asana, ClickUp, Figma, Canva, QuickBooks, Xero, Wave, Slack, Shopify, WooCommerce, PandaDoc, Ahrefs, Loom, Freshdesk, Zendesk, Zapier, ChatGPT, Grammarly, Google Analytics, Gusto, DocuSign, Calendly, Semrush, Make.com, Buffer, Hotjar, Vercel, Dropbox, 1Password, Bitwarden, Typeform, Zoom, Airtable, Webflow, Stripe, Jasper, Intercom, Crisp, NordVPN, Gmail, and Systeme.io. Source-reference coverage is complete for discovery purposes; it does not mean the records or every linked page have been fully verified. All 51 legacy records remain `needs_review`; the presence of source URLs alone does not establish full verification. Regional pricing pages must be treated as region-specific, not universal. Google Analytics has no separate standard-plan pricing URL recorded here; its official product page describes the standard Analytics tools as free of charge, while Analytics 360 is a distinct offering. DocuSign's official eSignature page links to a separate checkout pricing route that could not be fetched, so no pricing URL was retained. Hotjar's former homepage now redirects to Contentsquare's Hotjar successor page; the legacy Hotjar record requires a product-identity/brand-transition review and its old pricing link has been removed pending review. Stripe's generic pricing URL resolved to a Malaysia-localized pricing page during this check, so no pricing URL was retained for the USA/UK/Canada/Australia target markets pending region-specific verification. NordVPN's pricing page was localized to Australian dollars during this check; the link is retained as a regional source only, not as a universal price reference. Gmail's Workspace product page is recorded as a product reference, but no paid Workspace pricing is attributed to consumer Gmail.

## Guardrails
No changes were made to the homepage, chatbot, newsletter, legacy content, or article automation. The feature branch contains 1,199 additional candidate records beyond the 51 legacy entries. The latest two expansion batches added 250 candidates (IDs 1001–1250), each marked needs_review with an official-site candidate URL; pricing and full product verification remain pending. This branch has not been merged or deployed. Catalog updates are isolated to `feature/marketplace-foundation`; production deployment remains blocked by the Vercel build-rate limit.


## Homepage Browse integration update (2026-12-02)
- The shared catalog contains **1,250 unique records**: 51 retained legacy entries plus **1,199 candidate entries** (IDs 52–1250).
- The standalone `/browse/` page already loads `/features/catalog.json`; the homepage Browse Tools module previously used only its embedded 51-entry legacy array.
- The homepage Browse Tools module now loads the shared catalog, rebuilds category counts dynamically, and retains the embedded 51-entry array as a fallback if the catalog request fails.
- Legacy comparison, matcher, chatbot, and other `ZEVARA_TOOLS` consumers remain on the original array; Browse uses a separate `BENITEZH_BROWSE_TOOLS` collection so expansion does not silently change those feature contracts.
- Existing legacy affiliate fields are merged by slug into their matching catalog records, while the canonical official-site URL and verification fields come from the shared catalog.
- Browse cards show **Candidate listing · details require verification** and **Pricing not verified**; no numeric price, free-plan claim, score, rating, or affiliate relationship is invented for candidate records.
- All 1,199 expansion entries have unique names/slugs and an HTTPS official-site candidate URL in the current static audit. URL existence, canonical ownership, current product status, regional availability, and factual description verification remain outstanding; records remain `needs_review`.
- Added a catalog synchronization test and GitHub Actions workflow for catalog integrity and homepage Browse integration.
- This remains a feature-branch change only; no merge or production deployment has occurred.

## Homepage structural QA update (2026-12-02)
- Repaired the malformed trailing homepage fragment left in the branch and consolidated document boundaries to exactly one opening/closing `<html>` and `<body>` element. Existing styles and scripts were retained; only the stray broken code fragment and repeated closing tags were removed.
- The legacy comparison engine had a truncated starting-price row. It now states `Not verified` for both products rather than attempting to render a broken or unsupported price claim.
- Static parse check: all 60 script blocks were scanned; all executable inline scripts parsed successfully (JSON-LD/data script blocks and external scripts excluded from executable parsing).
- CI run `Catalog expansion tests` passed after the catalog-to-homepage integration. Full regression and marketplace contract tests are being rerun after the cleanup.