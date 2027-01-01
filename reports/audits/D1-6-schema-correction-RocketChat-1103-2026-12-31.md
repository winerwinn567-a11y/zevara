# D1.6 schema correction — Rocket.Chat ID 1103 (2026-12-31)

A full-catalog schema rerun exposed one pre-existing invalid plan status in `pricing-2026-12-official-source-1096-1105-001.json`:

- Plan: `Pro (legacy)`
- Incorrect value: `discontinued`
- Contract-supported value: `legacy`
- Correction: changed only the plan status to `legacy`; the plan remains non-current and unavailable for new purchases.
- No pricing, currency, evidence, free-plan, trial, or product lifecycle claims were changed.
- Commit: `3a9ff216bfdbb784ff1ab8605fa25abf4e0c3d87`.

This correction is required for the full 1,250-profile schema test to pass; it does not promote the legacy plan or alter the D1.6 source-review state.
