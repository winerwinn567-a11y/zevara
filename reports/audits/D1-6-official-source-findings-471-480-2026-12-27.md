# D1.6 official-source reconciliation — IDs 471–480 (2026-12-27)

Ten profiles checked against current official pricing pages, rate cards and documentation. This is vendor-source reconciliation, not independent human approval. All remain `in_progress`.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 471 | Soda | Soda Core open source/free self-hosted. Soda Cloud Free forever up to 3 datasets; new free accounts receive a 3-week paid-feature trial then revert to Free limits. Paid account types billed yearly/upfront; numeric paid prices not rendered publicly. Source: https://soda.io/pricing |
| 472 | Datafold | Customized pricing based on users and tables monitored/tested; comprehensive platform purchase. One-time migration conversion/validation and column-level lineage can be separately scoped. No fixed public price or standard self-serve trial. Source: https://www.datafold.com/faq/how-does-datafolds-pricing-work/ |
| 473 | Bigeye | Enterprise packages via AWS Marketplace/private offers: Data Observability/Data Quality, Data Classification, Lineage and Agent Trust Hub. Current marketplace view does not expose stable public list prices; custom quote. Source: https://www.bigeye.com/pricing |
| 474 | Estuary | Developer Free up to 10GB/month moved data and 2 connector instances. Cloud usage-based $0.50/GB; connector instances $100/month for first six, then $50/month each additional. Enterprise custom; 2-day paid-feature trial. Source: https://estuary.dev/pricing |
| 475 | Mage | Mage open-source core free to self-host. Mage Pro managed/private/hybrid cloud with production scaling, security and support; no public fixed price or self-serve trial. Source: https://www.mage.ai/pricing |
| 476 | Prefect | Hobby free: 2 users, 5 deployments, 500 serverless minutes/month. Starter $100/month: 3 users, 20 deployments, 75 serverless hours. Team $100/user/month: 4–8 users, 100 deployments, 225 serverless hours. Enterprise custom. Source: https://www.prefect.io/pricing |
| 477 | Dagster+ | Solo $10/month base + $0.040/credit; Starter $100/month base + $0.035/credit; Serverless compute $0.010/minute, Hybrid no extra compute charge. Pro unchanged by May 2026 update, contract/annual quote. Source: https://support.dagster.io/articles/3171123463-dagster-solo-and-starter-pricing-updates-may-2026 |
| 478 | Astronomer Astro | Developer deployments start $0.35/hour; Team starts $0.42/hour and adds observability/data quality, dedicated clusters, HA and 24x5 support. Business/Enterprise/Private Cloud custom quote. Replaced stale flat monthly assumptions with hourly usage pricing. Source: https://www.astronomer.io/pricing/ |
| 479 | Kestra | Core Apache 2.0 open source/self-hosted free; Cloud managed usage-based (task runs + compute seconds); Enterprise annual instance-based subscription sized by instances/environments/worker groups/support. Cloud 14-day trial; Enterprise guided trial. Source: https://kestra.io/pricing.html |
| 480 | Confluent Cloud | Basic first eCKU free then $0.14/eCKU-hour; Standard $0.75; Enterprise $1.75–$2.25; Freight $2.25 (2-eCKU minimum). Ingress/egress $0.05/$0.035–$0.050/$0.020–$0.050/$0.014–$0.030 per GB; storage $0.08/$0.08/$0.08/$0.03 per GB-month. Estimated monthly starts $0/$385/$895/$2,300 at 70% utilization. Source: https://www.confluent.io/pricing/ |

## Batch disposition
- IDs 471–480: 10/10 official-source reconciliations recorded.
- Corrections: Soda 3-week paid-feature trial; Estuary $0.50/GB and connector fees; Prefect current Hobby/Starter/Team limits; Dagster Solo/Starter pay-as-you-go effective May 2026; Astronomer hourly deployment rates; Kestra Cloud usage-based/Enterprise instance-based; Confluent current eCKU and data-transfer rates.
- dbt ID464 in the source registry was reopened after its official pricing page became reachable; source status updated and current claims captured in the preceding batch.
- Static consistency check: no duplicate evidence IDs and no missing evidence references.
- Latest changes not CI-passed; automated CI did not trigger. No profile independently verified.