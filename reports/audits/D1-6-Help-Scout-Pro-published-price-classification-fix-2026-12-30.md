# D1.6 QA correction — Help Scout Pro plan status

Date: 2026-12-30
Catalog ID: 84
Profile file: `reports/enrichment-batches/help-scout-pricing-001.json`
Data commit: `b6274ceae5e8be932eeb00b65742a47e78e54c35`

## Defect found by CI
The pricing audit emitted one `custom-quote-has-numeric-price` warning for Help Scout Pro. The profile classified Pro as `custom_quote` while also storing published numeric prices.

## Correction
The official pricing evidence already records:
- $75/user/month billed annually.
- $90/user/month billed monthly.
- Minimum 10 users and a demo requirement.

The plan status is corrected from `custom_quote` to `available`. A demo requirement and minimum seat count do not turn a publicly priced plan into custom quote. Both price options and their existing primary evidence reference are retained.

## Integrity
- No price, currency, cadence or minimum-seat value changed.
- No evidence was fabricated and no profile was marked verified.
- This is a classification correction to align the plan status with already-captured official numeric pricing.
- The earlier CI run exposed this warning; follow-up CI is required to confirm it is resolved.
