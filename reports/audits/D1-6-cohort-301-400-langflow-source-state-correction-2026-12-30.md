# D1.6 cohort 301–400 — Langflow source-state correction
**Date:** 2026-12-30  
**Scope:** resolve the remaining source-discovery item for Langflow (catalog ID 388). Research-only; no profile JSON changed and no claim promoted to `verified`.

## Official-source findings
- [Langflow official docs](https://docs.langflow.org/) describe Langflow as an open-source, Python-based framework that can be installed locally, run in Docker, or self-hosted on a server/Kubernetes. The official install guide lists the OSS Python package and minimum infrastructure requirements.
- [Langflow official product page](https://www.langflow.org/) offers a free start and links to GitHub; no current vendor-owned hosted-plan rate card was found.
- A historical Langflow announcement described DataStax-hosted Langflow as free, but that is no longer current: [DataStax Astra release notes](https://docs.datastax.com/en/astra-db-classic/release-notes.html) record “Removed DataStax Langflow from Astra. As an alternative, you can use Langflow OSS.”
- The old queue candidate URL did not provide a current pricing table. Third-party hosting providers can charge their own infrastructure prices; those are not Langflow subscription prices.

## Safe disposition
- Resolve the *no reachable pricing source* ambiguity for the OSS product: Langflow OSS is open source and self-hosted; software price is $0, while compute/hosting is chosen and billed separately by the operator/provider.
- Do not describe the discontinued DataStax hosted offer as currently available, and do not invent a current Langflow Cloud subscription.
- If the catalog entity is intended to mean a hosted SaaS rather than the OSS framework, product identity must be split or clarified before adding any SaaS price.
- Keep hosted price/trial unknown; do not promote any claim to `verified` until the catalog identity and exact product scope are confirmed.

## Status
This resolves the remaining source-discovery question for ID 388 without asserting a current hosted plan. No catalog profile JSON changed and no claim was marked verified.
