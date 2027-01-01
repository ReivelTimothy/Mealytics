# ML-10 | Normalisasi satuan dan harga bahan

Sumber [hasil ML-09](../dataset/cleaned/Mealytics.xlsx). Keluaran [workbook ML-10](../dataset/normalized/Mealytics.xlsx). Jalankan `python scripts/normalize_units_prices.py` dari root proyek dengan Python 3.9+ dan openpyxl 3.1. Skrip mengganti file keluaran hanya setelah pemeriksaan berhasil.

| Satuan | Jumlah acuan | Bahan | Baris takaran |
|---|---:|---:|---:|
| g | 100 | 135 | 1.775 |
| ml | 100 | 13 | 324 |
| butir | 1 | 3 | 66 |
| lembar | 1 | 4 | 7 |
| buah | 1 | 2 | 2 |
| kaleng | 1 | 1 | 1 |
| kantong | 1 | 1 | 1 |

Satuan sudah sesuai sehingga tidak diperlukan konversi. Harga acuan tetap dalam rupiah. Format Rp diterapkan pada sel angka dan rumus. Harga per satuan dihitung dari harga acuan dibagi jumlah acuan. Kalikan dengan jumlah pakai tanpa pembulatan antara. Bulatkan total resep ke rupiah terdekat dengan ROUND_HALF_UP, lalu bagi dengan porsi dan bulatkan kembali.

Validasi Excel mencakup daftar satuan, jumlah acuan, harga acuan, jumlah pakai positif dan kecocokan satuan takaran dengan ID bahan untuk baris yang tersedia. Setelah mengubah data acuan, periksa kembali baris terkait karena Excel hanya memvalidasi sel saat diedit.

Air atau es rumah tangga (ID air) tetap Rp0 sesuai dataset. Takaran 0,83 butir pada R4012562 tetap berupa desimal. Tidak ada penggabungan bahan atau penyesuaian harga pasar.

Hasil verifikasi atas data ML-09 mencakup 159 harga per satuan, 2.176 biaya bahan, 160 biaya resep dan 160 biaya per porsi. Semua cocok dengan toleransi selisih kurang dari Rp0,000001. Pemeriksaan ini menguji konsistensi perhitungan, bukan akurasi harga pasar.
