# Initial official-source review — Email Marketing batch

Checked: 2026-12-05  
Scope: first two legacy catalog entries with pricing claims; this is an evidence review, not approval to change public data.

## 1. ActiveCampaign

Existing catalog values (all still unverified):
- Legacy starting price: `9` (currency, billing interval, region, plan and contact count not represented).
- Legacy pros: Powerful automation; Built-in CRM; Great deliverability.
- Legacy cons: Learning curve; Pricier than Mailchimp; Complex for beginners.
- Legacy alternatives: Mailchimp; Brevo; MailerLite.

Official sources inspected:
- Pricing: https://www.activecampaign.com/pricing
- Help Center plan overview: https://help.activecampaign.com/hc/en-us/articles/14251311251356-Overview-of-ActiveCampaign-plans

Findings:
- Current official pricing page presents a plan selector requiring contact count and currency; it shows Starter, Plus, Pro and Enterprise, with annual billing selection and different included features/users.
- Page content includes marketing automation, email marketing, segmentation, CRM/ecommerce integrations, landing pages, attribution/reporting and optional/add-on capabilities. Availability differs by plan.
- The official page content retrieved does not establish a single universal starting price without selecting the relevant contact count, currency and billing configuration.
- The existing legacy value `9` cannot safely be displayed as current pricing until its currency, billing period, plan, contact count and applicable region are established.
- Existing subjective pros/cons are not independently proven by the pricing page. They require hands-on testing or credible independent evidence.
- ActiveCampaign affiliate URL exists in the legacy record; current program approval, allowed markets, attribution terms and tracking destination still require a separate affiliate-program check.

Disposition:
- Keep product verification at `needs_review`.
- Keep legacy price unverified; do not surface it as a current “from” price.
- Capture plan-level prices only after selecting and recording a defined market, contact quantity, currency and billing cadence.
- Add plan-level feature availability, not a single undifferentiated feature list.

## 2. Mailchimp

Existing catalog values (all still unverified):
- Legacy starting price: `13` (currency, billing interval, region and plan context not represented).
- Legacy free-plan flag: true.
- Legacy pros: Free up to 500 contacts; Easy to use; Good templates.
- Legacy cons: Gets expensive fast; Limited automation on free; Support lacking.
- Legacy alternatives: ActiveCampaign; Brevo; MailerLite.

Official source inspected:
- Pricing: https://mailchimp.com/pricing/marketing/

Findings:
- The retrieved official pricing page distinguishes a Free plan from a 14-day Standard trial. These must not be conflated.
- The page currently displays a Free plan with a 250-contact limit in the retrieved page content.
- Standard shows a 500-contact base selection and a monthly starting figure in the retrieved US-dollar view; the page also states that actual price changes with contact selection, discounts, overages, region/currency and applicable taxes/fees.
- The retrieved page states monthly email send limits are based on contact limits and vary by plan.
- Premium is shown with a 10,000-contact base selection and a higher starting price; this is not comparable to the old single `13` value without matching plan and contact count.
- The legacy “Free up to 500 contacts” statement conflicts with the current page content retrieved (250-contact Free limit). Do not publish the old threshold without rechecking the exact market/account context.
- “Easy to use”, “Good templates”, “Gets expensive fast” and “Support lacking” are editorial judgements, not facts proven by the pricing page.

Disposition:
- Keep product verification at `needs_review`.
- Mark the legacy free-contact claim for correction/review; do not overwrite public record until a reviewer confirms the exact market and current pricing-page behavior.
- Pricing comparison must use a consistent contact count, currency, region and monthly/annual cadence.
- Separate the Free plan from Standard's 14-day trial.
- Reassess pros/cons using feature documentation, independent review evidence and hands-on testing.

## 3. Batch rule demonstrated by these reviews

The old catalog's single numeric `price` and boolean `priceFree` fields are insufficient for trustworthy comparison. In particular:
- A dynamic price calculator must be represented as a price range/configuration or as “select quantity to calculate”, not as a fabricated fixed amount.
- Contact-based products must be compared at a shared contact quantity.
- A free plan and a free trial must be separate fields.
- A vendor's pricing page is primary evidence for its own public price, but does not independently validate usability claims or subjective pros/cons.
- Source retrieval date must be recorded exactly; recheck before release if the price page changes.

## Sources

- ActiveCampaign official pricing and plan content, retrieved 2026-12-05: https://www.activecampaign.com/pricing
- ActiveCampaign official plan overview, updated 2026-08-20: https://help.activecampaign.com/hc/en-us/articles/14251311251356-Overview-of-ActiveCampaign-plans
- Mailchimp official pricing content, retrieved 2026-12-05: https://mailchimp.com/pricing/marketing/

## Scope limitation

Only two products were reviewed in this first source pass. No public catalog JSON was changed, no prices were promoted to verified, and no claim is made that the remaining 1,248 records have been checked.


## 4. Follow-up source check — 2026-12-05

Official pricing pages were rechecked for the two records above.

### ActiveCampaign — current official references
- Pricing page: https://www.activecampaign.com/pricing
- Plan overview (updated August 20, 2026): https://help.activecampaign.com/hc/en-us/articles/14251311251356-Overview-of-ActiveCampaign-plans
- The pricing page currently uses selectors for channel, email contacts and currency and presents configured prices rather than one universal list price.
- The Help Center distinguishes Starter, Plus, Professional and Enterprise Email plans, and describes separate WhatsApp plans and optional add-ons. The 14-day trial is a trial, not a permanent free plan.
- The plan overview documents differences in automation capabilities, segmentation, reporting, support and CRM integrations. Do not flatten plan-specific entitlements into a universal feature list.
- Disposition: no fixed starting price until target market, currency, contact quantity, plan and billing cadence are recorded.

### Mailchimp — current official references
- Pricing page: https://mailchimp.com/pricing/marketing/
- Plan details: https://mailchimp.com/help/about-mailchimp-pricing-plans/
- The Free plan is currently described as up to 250 contacts and 500 monthly sends (daily limit 250). This conflicts with the legacy catalog bullet “Free up to 500 contacts”.
- Standard is presented with a 14-day trial and a displayed starting price of $20/month in the retrieved USD pricing view; the page's base selection is 500 contacts and actual pricing changes with contact count. Essentials is displayed starting at $13/month in the USD view. These are plan-specific starting figures, not interchangeable universal prices.
- The old catalog value 13 could coincide with an Essentials starting figure in this USD view, but the old record has no plan, contact quantity, currency or billing metadata. It must remain unverified and must not be silently reinterpreted.
- Disposition: separate Free plan from paid-plan trials; store pricing only with explicit plan, USD/market, contact count, billing interval and checked date.

### Evidence boundaries
- These sources establish vendor-published plan/pricing descriptions only. They do not prove usability, deliverability, comparative value, support quality or customer satisfaction.
- Editorial pros/cons and ratings still need independent review-platform evidence or hands-on testing.
- Search-result snapshots are discovery aids; before publishing a price, a reviewer must inspect the live vendor page with a fixed market and pricing configuration and record the actual checked date.
