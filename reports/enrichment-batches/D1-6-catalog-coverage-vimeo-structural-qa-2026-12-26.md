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
