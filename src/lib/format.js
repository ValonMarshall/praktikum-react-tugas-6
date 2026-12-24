// src/lib/format.js
// Pemformat angka ke Rupiah (mis. 15000 -> "Rp 15.000")
export const rupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
