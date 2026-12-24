# Catatan Keuangan Mandiri (My Money Tracker - Lite)

Aplikasi catatan keuangan pribadi berbasis **Next.js (App Router)** dan React.
Dikerjakan dengan alur *Spec-Driven Vibe Coding* (lihat `PRD.md` dan `RULES.md`),
GitHub Workflow (feature branch, Pull Request, git pull), dan deployment otomatis ke Vercel.

## Menjalankan di lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi
npm run lint
```

## Struktur singkat

- `src/app/` : layout, halaman utama, `not-found.js`, `error.js`, `globals.css`
- `src/components/` : `AplikasiKeuangan`, `FormTransaksi`, `DaftarTransaksi`, `RingkasanSaldo`, `Kartu`
- `src/lib/` : `format.js` (Rupiah), `penyimpananTransaksi.js` (hook localStorage)
