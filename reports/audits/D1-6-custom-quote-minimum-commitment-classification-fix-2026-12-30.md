# D1.6 QA correction — custom-quote commitments are not fixed plan prices

Date: 2026-12-30
Data commits:
- `3381281edf61b187f1e413d347a9782e83b11339` — Grafana Cloud ID 318
- `66ff4bea1dc0e8202045b7127cac30d85e7e9cc1` — Calendly ID 30

## Defect
The pricing audit identified two custom-quote plans with numeric amounts in the plan `price` field. Both amounts were public minimum commitments, not fixed plan prices.

## Corrections
- **Grafana Cloud Enterprise (ID 318):** removed the numeric `price` value from the custom-quote plan. Preserved the published USD 25,000/year minimum annual spend commitment in `billingUnit` and `priceNotes`.
- **Calendly Enterprise (ID 30):** removed the numeric `price` value from the custom-quote plan. Preserved the published USD 15,000/year starting threshold and 50-seat minimum in `billingUnit` and `priceNotes`.

The custom-quote status remains intact because the final package is sales-scoped. Root starting-price fields for Grafana and Calendly were not changed.

## Integrity
- No published commitment was discarded; both remain in explicit text fields with annual units and minimum-seat context.
- No numeric commitment was represented as a fixed subscription price.
- No claim was marked verified and no reviewer identity was added.
- Follow-up CI must confirm the pricing audit no longer reports these false-positive classifications.
