"use client";
// src/components/AplikasiKeuangan.jsx (Versi Iterasi 1 - Fondasi Awal)
// Komponen induk: memegang state transaksi (disimpan di localStorage).
import Kartu from "./Kartu";
import FormTransaksi from "./FormTransaksi";
import { useTransaksi } from "@/lib/penyimpananTransaksi";

export default function AplikasiKeuangan() {
  const { daftarTransaksi, simpanTransaksi } = useTransaksi();

  // Menambah transaksi (immutable: spread)
  const tambahTransaksi = (transaksiBaru) => {
    simpanTransaksi([...daftarTransaksi, transaksiBaru]);
  };

  return (
    <div className="wadah">
      <h1 className="judul">My Money Tracker - Lite</h1>
      <p className="subjudul">Catatan keuangan pribadi, tersimpan otomatis di browser.</p>

      <Kartu judul="Tambah Transaksi">
        <FormTransaksi onTambah={tambahTransaksi} />
      </Kartu>

      <p style={{ color: "#ffffff" }}>
        Total transaksi tersimpan di localStorage: {daftarTransaksi.length}
      </p>
    </div>
  );
}
