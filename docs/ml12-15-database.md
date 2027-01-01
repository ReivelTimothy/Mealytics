# EP-02 | Implementasi database ML-12 sampai ML-15

## Menyiapkan lingkungan

Jalankan dari root proyek setelah dependensi npm tersedia. Gunakan Python 3.9+ dan pastikan server/.env menunjuk ke proyek Supabase yang sama untuk DIRECT_URL (migrasi dan seed) dan DATABASE_URL (backend). Gunakan variabel PYTHON untuk memilih executable Python bila perlu.

```sh
python -m pip install -r scripts/requirements.txt
npm run db:generate -w server
npm run db:deploy -w server
npm run db:seed -w server
npm run db:verify -w server
```

Deploy menerapkan migrasi tertunda. Migrasi awal membutuhkan auth.users dan role Supabase anon serta authenticated. FK users.id ke auth.users.id dikelola lewat SQL. Pertahankan FK ini saat meninjau migrasi berikutnya. Penghapusan fisik akun yang masih punya profil dibatasi. Gunakan deleted_at untuk status akun dan menu. Fitur login dan anonimisasi masih perlu diimplementasikan.

RLS aktif di enam tabel tanpa kebijakan akses klien langsung. Server menggunakan Prisma. Pemeriksaan hak akses dan kepemilikan data perlu diterapkan pada endpoint terkait.

## Menguji data

Seed membaca dataset/normalized/Mealytics.xlsx. Kategori berasal dari nama delapan sheet pertama di dataset/raw/Pilihan_160_Menu_Indonesia.xlsx berdasarkan ID resep. Seed tidak mengganti data yang sudah ada. Jika data sumber dan database berbeda, transaksi dibatalkan. Takaran berulang dipertahankan. Verifikasi hanya membaca ID dataset awal sehingga menu tambahan admin tidak masuk perbandingan.

Verifikasi membandingkan 159 bahan, 160 resep, dan 2.176 baris takaran beserta teksnya. PostgreSQL menjumlahkan jumlah pakai dikali harga acuan dibagi jumlah acuan lalu membulatkan total per resep ke rupiah. Total yang sudah dibulatkan dibagi porsi acuan dan dibulatkan lagi. Kedua hasil harus sama dengan Excel untuk setiap resep. Jalankan db:verify untuk mengecek ulang tanpa menulis data.
