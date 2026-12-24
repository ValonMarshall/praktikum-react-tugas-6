# Product Requirements Document (PRD) — Catatan Keuangan Mandiri (My Money Tracker - Lite)

## 1. Tujuan Produk
Membangun aplikasi catatan keuangan pribadi berbasis Next.js untuk mencatat pemasukan dan
pengeluaran, melihat saldo otomatis, memfilter daftar transaksi, dan menyimpan data secara
otomatis di browser (localStorage), lalu diterbitkan ke Vercel.

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/FormTransaksi.jsx` (Fondasi Awal)
- Input teks keterangan (`keterangan`), wajib diisi, maksimal 60 karakter.
- Input angka nominal (`nominal`), wajib lebih dari 0.
- Dropdown jenis (`jenis`): `"pemasukan"` atau `"pengeluaran"`.
- Tombol submit nonaktif (`disabled`) jika keterangan kosong / lebih dari 60 karakter atau nominal tidak valid.
- Saat dikirim, memanggil prop `onTambah(transaksiBaru)` lalu mengosongkan formulir.

### Iterasi 2: `src/components/DaftarTransaksi.jsx` (Fitur Lanjutan via Pull Request)
- Menerima props: `daftarTransaksi`, `onHapus`, dan `dimuat`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.
- Menampilkan badge warna jenis (`pemasukan` hijau, `pengeluaran` merah) dan nominal berformat Rupiah.
- Menyediakan tombol Hapus pada setiap transaksi (memanggil `onHapus(id)`).
- Menampilkan pesan informatif jika daftar kosong.

### Iterasi 3: `src/components/RingkasanSaldo.jsx` (Fitur Lanjutan via Pull Request)
- Menerima prop `daftarTransaksi`.
- Menghitung total pemasukan, total pengeluaran, dan saldo (pemasukan - pengeluaran) sebagai nilai turunan, bukan state.
- Saldo berwarna hijau jika >= 0 dan merah jika negatif; semua angka diformat Rupiah.

### Iterasi 4: Pencarian Transaksi pada `src/components/DaftarTransaksi.jsx` (Fitur via Pull Request)
- Menambahkan kolom pencarian (`type="search"`) di atas tombol filter.
- Pencarian mencocokkan `keterangan` (tidak membedakan huruf besar/kecil) dan bekerja bersamaan dengan filter jenis.
- Menampilkan jumlah hasil ("X dari Y transaksi") dan pesan khusus jika tidak ada transaksi yang cocok.
- Tidak mengubah kontrak struktur data pada bagian 3.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `daftarTransaksi` di `src/components/AplikasiKeuangan.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "keterangan": "Gaji bulanan",
  "nominal": 3500000,
  "jenis": "pemasukan"
}
```
Nilai `jenis` hanya boleh `"pemasukan"` atau `"pengeluaran"`.

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...daftar, baru]`, `.map()`, `.filter()`).
2. Data tersimpan otomatis di `localStorage` dengan kunci `"catatan-keuangan"` dan tetap ada setelah halaman di-refresh.
3. Halaman dirender tanpa galat hydration di Next.js (`npm run dev` tidak menampilkan warning di console).
4. Proyek lolos `npm run build` dan `npm run lint` tanpa error maupun warning.
