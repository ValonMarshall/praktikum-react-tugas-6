"use client";
// src/components/DaftarTransaksi.jsx
// Daftar transaksi + filter jenis + hapus (Iterasi 2).
import { useState } from "react";
import { rupiah } from "@/lib/format";

const OPSI_FILTER = [
  { nilai: "semua", label: "Semua" },
  { nilai: "pemasukan", label: "Pemasukan" },
  { nilai: "pengeluaran", label: "Pengeluaran" },
];

export default function DaftarTransaksi({ daftarTransaksi, onHapus, dimuat }) {
  const [filter, setFilter] = useState("semua");

  const hasil = daftarTransaksi.filter(
    (t) => filter === "semua" || t.jenis === filter,
  );

  if (!dimuat) {
    return <p className="kosong">Memuat catatan...</p>;
  }

  return (
    <div>
      <div className="baris baris-antar">
        <div className="baris">
          {OPSI_FILTER.map((opsi) => (
            <button
              key={opsi.nilai}
              type="button"
              className={`tombol tombol-filter ${filter === opsi.nilai ? "aktif" : ""}`}
              onClick={() => setFilter(opsi.nilai)}
            >
              {opsi.label}
            </button>
          ))}
        </div>
        <span className="info-hasil">
          {hasil.length} dari {daftarTransaksi.length} transaksi
        </span>
      </div>

      {hasil.length === 0 ? (
        <p className="kosong">
          {daftarTransaksi.length === 0
            ? "Belum ada transaksi apapun, kawan"
            : "Tidak ada transaksi pada kategori ini."}
        </p>
      ) : (
        <ul className="daftar">
          {hasil.map((t) => {
            const pemasukan = t.jenis === "pemasukan";
            return (
              <li key={t.id} className="item">
                <div className="ket">
                  {t.keterangan}
                  <span
                    className={`badge ${pemasukan ? "badge-pemasukan" : "badge-pengeluaran"}`}
                    style={{ marginLeft: "8px" }}
                  >
                    {pemasukan ? "Pemasukan" : "Pengeluaran"}
                  </span>
                </div>
                <span className={pemasukan ? "pemasukan" : "pengeluaran"}>
                  {pemasukan ? "+" : "-"} {rupiah(t.nominal)}
                </span>
                <button
                  type="button"
                  className="tombol tombol-merah tombol-kecil"
                  onClick={() => onHapus(t.id)}
                >
                  Hapus
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
