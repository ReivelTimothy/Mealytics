# ML-08 | Audit dataset Mealytics

Sumber `dataset/raw/Pilihan_160_Menu_Indonesia.xlsx`. Audit membaca nilai tersimpan dan menghitung ulang biaya secara terpisah. File asli tetap utuh.

## Keputusan

Lanjut ke ML-09. Tunda impor final hingga baris berulang ditinjau dan kebijakan harga asumsi disepakati. Kecocokan hitungan hanya menunjukkan konsistensi internal. Harga pasar dan keakuratan konversi belum diverifikasi.

## Cakupan dan kelengkapan

- Ayam, Ikan, Kambing, Sapi, Tahu, Telur, Tempe dan Udang masing-masing berisi 20 menu. Seluruh 160 ID dan nama menu unik setelah spasi tepi dihapus dan kapitalisasi diabaikan.
- Lembar menu B-L memuat nomor, nama, likes (Loves), bahan kunci, alasan, judul asli, porsi, biaya resep, biaya porsi, ID dan dasar porsi. Semua terisi. Porsi berupa bilangan bulat positif. Semua dasar porsi menyebut asumsi.
- Harga Bahan memuat 159 ID dan nama unik. Jumlah acuan positif. Tanggal kosong pada 135 baris, sumber kosong pada 123 dan wilayah kosong pada satu baris (air). Simpan metadata yang kosong sebagai NULL.
- Takaran Bahan memuat 2.176 baris. Seluruh kolom B-J terisi. Semua ID terhubung, nama menu, nama bahan dan satuan cocok dengan data induk. Semua menu dan bahan digunakan. Jumlah pakai positif, minimum 0,35. Gunakan desimal.
- Tidak tersedia kolom nutrisi, langkah memasak, waktu memasak atau gambar. Nilai nutrisi tidak dapat divalidasi. Jangan mengisi data yang hilang dengan perkiraan baru.

## Pemeriksaan biaya

Harga satuan = harga acuan / jumlah acuan. Biaya baris = jumlah pakai x harga satuan. Toleransi selisih untuk kedua pemeriksaan sebesar Rp0,000001. Jumlahkan semua baris per ID resep sebelum membulatkan ke rupiah terdekat (ROUND_HALF_UP). Bagi hasil pembulatan dengan porsi lalu bulatkan kembali.

| Pemeriksaan | Cocok |
|---|---:|
| Harga satuan | 159/159 |
| Biaya bahan | 2.176/2.176 |
| Biaya resep | 160/160 |
| Biaya porsi | 160/160 |

## Risiko dan tindak lanjut

1. **ML-09** Ada 2.087 pasangan resep dan bahan unik. Sebanyak 83 pasangan pada 43 resep muncul berulang. Dari 172 baris terkait, ada 15 baris tambahan yang identik dengan kemunculan sebelumnya berdasarkan nilai B-J setelah trim. Lihat [daftar pemeriksaan](dataset-review.csv) dengan nomor baris Excel. Kolom terakhir menunjukkan baris lain yang identik. Bandingkan dengan resep sumber sebelum menghapus atau menggabungkan. Contohnya baris 8 dan 14 memakai bawang putih dengan takaran berbeda.
2. **ML-10** Ada 1.345 konversi, 598 asumsi takaran, 230 takaran resep, dua rentang dan satu asumsi pengenceran santan. Sebanyak 152 resep memakai asumsi takaran termasuk pengenceran. Pertahankan teks asli dan dasar takaran. Satuan yang dipakai adalah g, ml, lembar, butir, buah, kaleng dan kantong. Jangan konversi antarjenis satuan tanpa faktor spesifik bahan.
3. **ML-10** Ada 122 harga asumsi, 21 pantauan, 11 tercantum, empat estimasi berbasis rujukan dan satu alokasi nol untuk air atau es rumah tangga. Seluruh menu memakai setidaknya satu harga asumsi. Tampilkan biaya sebagai estimasi dan pertahankan penanda sumber serta tanggal.
4. **ML-11 hingga ML-15** Pertahankan ID sumber untuk resep dan bahan. Gunakan ID baris tersendiri pada relasi resep dan bahan agar pemakaian berulang tetap tercatat. Simpan kategori dari nama lembar. Hitung ulang setelah normalisasi dan bandingkan dengan hasil awal sebelum seed.
