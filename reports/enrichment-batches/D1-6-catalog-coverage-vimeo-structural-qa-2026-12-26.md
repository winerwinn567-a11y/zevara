# D1.6 Correction — Catalog Coverage and Vimeo Structural QA
Tanggal: 2026-12-26

## Koreksi rekonsiliasi enam ID

Pemeriksaan langsung `features/catalog.json` mengonfirmasi keenam ID memang ada di katalog induk. Statusnya:

| ID | Nama | Katalog induk | Profil batch D1.6 |
|---:|---|---|---|
| 801 | Coupa | Ada | Ditemukan pada file `pricing-2026-12-official-source-181-190-801-001.json` |
| 926 | WebinarJam | Ada | Belum ditemukan; file batch 926–935 berisi ID 927–935 |
| 1069 | Invoice Ninja | Ada | Belum ditemukan pada file batch rentang 1066–1075 |
| 1071 | Saleor | Ada | Belum ditemukan pada file batch rentang 1066–1075 |
| 1111 | TidyCal | Ada | Belum ditemukan pada file batch rentang 1106–1115 |
| 1130 | Uploadcare | Ada | Belum ditemukan pada file batch rentang 1126–1135 |

Jadi **1 dari 6 sudah ditemukan di batch lain (Coupa/801)**. Lima profil masih belum ditemukan pada file batch yang diperiksa: 926, 1069, 1071, 1111, 1130. Katalog induk berisi nama dan website resmi, tetapi belum memiliki pricingUrl untuk keenam record; harga lama/null tidak boleh dipakai sebagai bukti harga terkini. Jangan membuat profil pengganti atau menebak harga.

## Vimeo (ID 169) — pemeriksaan struktur lebih rinci

Sumber: `pricing-2026-12-official-source-160-170-001.json`.

- 13 plan records; 43 usage-limit records; 11 feature records; 20 integration records.
- 67 evidence records dan 67 ID evidence unik.
- 137 pemakaian evidenceRefs; **0 referensi rusak**.
- **0 ID evidence duplikat**.
- Semua evidence memiliki URL dan checkedAt.
- Semua plan memiliki name, status, billingInterval, dan billingUnit.
- Pricing status `current`, tetapi reviewState tetap `in_progress`; reviewer kosong dan method `not_reviewed`.
- AI Highlights tetap `requires_confirmation` karena konflik sumber resmi. Jangan menjanjikan akses Core.
- Harga regional direct checkout GBP/CAD/AUD belum terkonfirmasi.
- Pembatasan akses publik Vimeo di Indonesia dan pengecualian Enterprise custom subdomain tetap perlu ditampilkan secara terpisah; ini bukan bukti uji akses jaringan aktual.

Hasil ini adalah pemeriksaan struktur dan referensi evidence, bukan eksekusi penuh JSON Schema validator atau independent reviewer QA. Tidak ada status yang dinaikkan menjadi `verified`.

## CI dan batas perubahan

Commit sebelumnya `4273720`: BENITEZH regression tests dan Catalog foundation tests lulus. PR #208 tetap Draft, open, unmerged. Main dan Production tidak diubah.

## Follow-up exact catalog and Vimeo checks — 2026-12-26

- Parsed the complete `features/catalog.json` on this branch: 1,250 catalog entries. All six IDs in the reconciliation set (801, 926, 1069, 1071, 1111, 1130) exist in the canonical catalog with the expected names.
- Coupa (801) has a D1.6 profile in another batch. WebinarJam (926), Invoice Ninja (1069), Saleor (1071), TidyCal (1111), and Uploadcare (1130) remain absent from the specific batch files checked. Their catalog pricing URLs are null and price verification is unverified; no price or profile was fabricated.
- Rechecked the Vimeo (169) structured profile directly: 13 plans, 43 limits, 11 feature groups, 20 integrations, 67 evidence records; zero duplicate evidence IDs and zero broken evidenceRefs. All plan records have name, status, billingInterval and billingUnit.
- Inspected the JSON Schema file location and profile shape, but did not execute the repository's full JSON Schema validator locally in this check. The two passing CI workflows on the prior PR head are the automated test evidence; no independent reviewer is assigned.
- Vimeo remains `in_progress` / `not_reviewed`. AI Highlights conflict remains unresolved; GBP/CAD/AUD direct web-checkout amounts and trial duration/card requirements remain unknown. Indonesia's Enterprise custom-subdomain exception is explicitly qualified and must not be presented as general consumer Vimeo access.
- No catalog records were changed, no profile was promoted to `verified`, and Main/Production were not changed.

## Validator implementation review — 2026-12-26

- Read `scripts/validate-catalog-profiles.js`, `tests/catalog-profile-validator.test.js`, and `schemas/catalog-profile.schema.json` from this branch.
- The repository validator checks schema constraints, catalog-ID matching, duplicate enriched IDs, duplicate catalog IDs, identity warnings and per-profile evidenceRefs. Its CLI reads every JSON file in `reports/enrichment-batches`; the test suite asserts 1,250 profiles, zero schema errors, zero missing/duplicate catalog IDs, and zero unresolved evidence references.
- The validator is a repository-local JavaScript implementation of a subset of JSON Schema; it is not a full standards-compliant JSON Schema engine. The implementation supports the constructs used by the current profile schema, but this review did not execute it.
- Attempted to obtain an executable local checkout; the runtime could not resolve github.com, and no workflow-dispatch action is available through the connected GitHub tools in this session. Therefore no new schema-test pass is claimed for commit `496477a`; prior CI evidence must not be treated as validation of this new commit.
- Batch-file inspection confirms the expected files for 1066–1075, 1076–1085, 1106–1115 and 1126–1135 exist, but omit IDs 1069, 1071, 1111 and 1130 respectively. ID 926 was not found in the checked 826–985 range files. Catalog records exist for all five, but their D1.6 profile coverage remains unconfirmed outside the files actually inspected.
- No new profile data was added and no reviewState was promoted. Keep the five IDs on the reconciliation list until the full batch inventory can be scanned or source-backed enrichment is completed.

## Reconciliation correction — 2026-12-26

- TidyCal (catalog ID 1111) is confirmed in `pricing-2026-12-official-source-008.json`; do not create a duplicate.
- Uploadcare (catalog ID 1130) was removed from the newer 1106–1250 research batch because an earlier historical profile is already canonical, as documented in `D1-6-1106-1250-validation-notes-2026-12-19.md`. The older record's exact filename was not located in this pass, so do not create a duplicate pending inventory reconciliation.
- This reduces the unresolved inventory from five to three IDs: WebinarJam (926), Invoice Ninja (1069), and Saleor (1071). They are present in the 1,250-entry catalog, but were not found in the relevant range files inspected; their existence elsewhere in the 276-file batch directory has not yet been exhaustively ruled out.
- CI for prior head `35a742f2d8b90d950c88c3ec5b30545a14e6a4aa` completed successfully: Catalog foundation tests and BENITEZH regression tests both concluded `success`. The catalog workflow executes `node --test tests/*.test.js`, including `catalog-profile-validator.test.js`; this is evidence for that exact head, not this documentation-only follow-up commit.
