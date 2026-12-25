# D1.6 Follow-up Reconciliation — Missing Batch IDs and Vimeo
Tanggal: 2026-12-26

## CI untuk laporan batch terbaru
Commit `5e6b6f8d88df7e80ac02614a07451f17cbb74ece`:
- BENITEZH regression tests: **passed** (run 51827598412).
- Catalog foundation tests: **passed** (run 51827598421).
- Tidak ada run Zevara source regression yang muncul pada pemeriksaan ini; tidak diklaim lulus.
- PR #208 tetap open, Draft, unmerged. Main/Production tidak disentuh.

## Rekonsiliasi ID yang tidak ditemukan di rentang batch
Pencarian file dan pemeriksaan batch kanonis pada branch menemukan beberapa ID memang berada di file batch lain, sehingga bukan profil yang perlu dibuat ulang:

| ID | Nama | File kanonis |
|---:|---|---|
| 773 | MarginEdge | `pricing-2026-12-official-source-004.json` |
| 789 | Zoho Expense | `pricing-2026-12-official-source-003.json` |
| 987 | Overleaf | `pricing-2026-12-official-source-005.json` |
| 1082 | Proton Pass | `pricing-2026-12-official-source-004.json` |
| 1104 | Zulip | `pricing-2026-12-official-source-005.json` |
| 1129 | Filestack | `pricing-2026-12-official-source-007.json` |
| 1145 | Typst | `pricing-2026-12-official-source-007.json` |
| 1161 | Pictory | `pricing-2026-12-official-source-005.json` |

Status semua profil di atas tetap `in_progress`. Tidak ada duplikasi baru yang dibuat.

Belum ditemukan pada pencarian dan pemeriksaan file yang tersedia: **801, 926, 1069, 1071, 1111, 1130**. Ini masih berstatus belum terpetakan; jangan menyimpulkan ID tidak ada di katalog sebelum pemeriksaan katalog induk langsung.

## Vimeo (ID 169) — pemeriksaan struktur profil saat ini
File kanonis: `pricing-2026-12-official-source-160-170-001.json`.
- Status: `in_progress`; metode review masih `not_reviewed`; tidak verified.
- Pricing status: `current`; 13 plan records; 67 evidence records.
- Ada limit terstruktur untuk storage, bandwidth, seats/team members, live events dan AI credits.
- Harga regional GBP/CAD/AUD direct web checkout belum dikonfirmasi. Bukti Apple App Store tidak boleh disamakan dengan harga checkout web Vimeo.
- Vimeo AI Highlights masih memiliki konflik sumber resmi: halaman matriks/Core menyebut Core+, sedangkan dokumentasi fitur khusus dan Enterprise menyebut Enterprise-only. Profile tetap konservatif dengan entitlement `requires_confirmation`; jangan janjikan Core.
- Akses publik Vimeo dibatasi di Indonesia; ada rute Enterprise custom subdomain `vimeo.work` yang perlu enablement Vimeo, bukan pemulihan akses konsumen biasa.
- Pemeriksaan ini memvalidasi konsistensi isi profil dan status sumber yang dicatat; bukan independent reviewer QA, legal/security assurance, atau uji akses jaringan nyata.

## Batasan
Pencarian GitHub code search dapat terbatas pada indeks default branch. Hasil “tidak ditemukan” pada enam ID di atas belum cukup untuk menandai katalog utama kehilangan ID. Tidak ada harga, plan, atau klaim baru yang direka. Tidak ada status profil dinaikkan menjadi verified.
