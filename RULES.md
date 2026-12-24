# Aturan Teknis Proyek (AI & Developer Guardrails)

1. Gunakan Next.js App Router (`src/app/`) dan React Functional Components berekstensi `.jsx` / `.js` (tanpa TypeScript).
2. Dilarang menginstal library CSS atau ikon eksternal; gunakan class yang sudah ada di `src/app/globals.css`.
3. Simpan seluruh komponen anak di dalam direktori `src/components/`; fungsi pembantu di `src/lib/`.
4. Gunakan nama prop dan kunci objek JSON persis seperti tertulis di `PRD.md` bagian 3 (`id`, `keterangan`, `nominal`, `jenis`).
5. Komponen yang memakai `useState`, event handler, atau `localStorage` wajib diawali `"use client"`. Halaman (`page.js`) dibiarkan Server Component.
6. Akses `localStorage` hanya lewat hook `useTransaksi` di `src/lib/penyimpananTransaksi.js` (jangan membaca `localStorage` langsung saat render, agar tidak terjadi hydration mismatch).
7. Pembaruan array wajib immutable (`[...daftar, baru]`, `.map()`, `.filter()`); dilarang `push`, `splice`, atau mengubah objek langsung.
8. Setiap perubahan wajib lolos `npm run build` dan `npm run lint` sebelum di-commit.
