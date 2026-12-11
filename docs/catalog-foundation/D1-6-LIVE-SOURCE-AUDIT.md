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
