# Zevara Intelligence & Security Command Center

## Scope
This is an isolated, static, internal-facing preview UI. It does not replace the Hybrid homepage or Legacy features.

- Entry point: `/internal/intelligence.html`
- Branch: `feature/intelligence-security-command-center`
- Latest READY Preview: https://zevara-iz5uqpcpq-winerwinn.vercel.app/internal/intelligence.html
- Branch Preview alias: https://zevara-git-feature-intelligence-security-comma-9675b3-winerwinn.vercel.app/internal/intelligence.html
- Preview commit: `dcf6bcba8b33488134df86981ae9285f84172217`
- Deployment protection: Vercel SSO is enabled for deployment URLs, but custom domains are excluded.

## Workspaces
- Overview
- Market Intelligence
- Security Intelligence
- Compliance Intelligence
- Revenue Intelligence
- AI Team Reports
- Data Sources

## Data integrity
No live analytics, affiliate, security scanner, compliance feed, or admin data API is connected. Unknown values intentionally remain `Not connected`, `Not assessed`, or `Waiting for verified data`. The dashboard does not fabricate KPIs, security findings, risk levels, forecasts, or revenue.

The AI Team Reports area is an evidence register, not proof that all listed agents are connected or have delivered reports. It distinguishes the recorded Grok market report and Mistral checklist from unverified agent execution.

## Security boundaries
- No production deployment or merge is part of this work.
- No Supabase database, RLS, auth, secrets, Make scenarios, or backend endpoints are modified.
- No authentication system is implemented by this static page.
- The page includes `noindex,nofollow,noarchive` metadata; this is not an access-control mechanism.
- Vercel SSO protects deployment URLs, but not custom domains. Keep this preview-only; do not merge or expose it on a custom domain until app-level access control is implemented and independently verified.

## Verification
The source-level acceptance tests are in `test/intelligence-dashboard.test.cjs`.
Run from repository root:

```sh
node --test test/intelligence-dashboard.test.cjs
```

Latest GitHub Actions source test run: `45910660961` — passed.

These are source checks only. They do not replace browser testing, security scanning, legal review, or verification of live data connectors. Browser visual review and existing admin authentication verification remain incomplete.

## Next implementation phase
1. Review the white-theme UI on desktop and mobile while signed in through authorized Vercel SSO.
2. Verify existing admin authentication and access boundaries before adding any real admin data.
3. Approve read-only data contracts and source provenance for each workspace.
4. Connect one source at a time; include timestamp, source, freshness, and confidence metadata.
5. Perform security and privacy review before any public release.
