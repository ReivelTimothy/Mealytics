# ML-09 | Cleaning dan normalisasi bahan

Jalankan `python scripts/clean_ingredients.py` dari root proyek dengan Python 3.9 atau lebih baru. Skrip membaca `dataset/processed/Mealytics.xlsx` dan menulis ulang [hasil cleaning](../dataset/cleaned/Mealytics.xlsx) serta [riwayat perubahan](ml09-changes.csv). Nomor baris CSV mengacu pada sheet Takaran Bahan di file processed dan cleaned.

## Hasil

- Teks Bahan pada resep berubah pada 167 baris dari 98 menu. Spasi berlebih dirapikan dan ejaan diseragamkan mengikuti Harga Bahan.
- Padanan yang digunakan meliputi cabe menjadi cabai, bawang bombay menjadi bawang bombai, sereh menjadi serai, langkuas menjadi lengkuas, saos menjadi saus dan toge menjadi tauge.
- Seluruh 159 nama bahan sudah sesuai dengan ID pada Harga Bahan. Nama dan satuan pada semua 2.176 baris cocok dengan data induk.
- Seluruh 83 pasangan berulang dipertahankan, termasuk 15 kemunculan tambahan yang identik. Tanpa informasi tahap memasak, penghapusan dapat mengurangi jumlah pakai dan biaya. Saat membuat ERD, gunakan ID detail terpisah. Agregasikan per bahan hanya untuk daftar belanja.
- Verifikasi ulang dengan openpyxl terhadap seluruh sel dalam mode formula dan mode nilai tersimpan menunjukkan perubahan hanya pada kolom G Takaran Bahan. Semua harga, kuantitas, rumus dan biaya 160 menu tetap sama.
