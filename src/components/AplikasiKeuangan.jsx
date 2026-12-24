"use client";
// src/components/AplikasiKeuangan.jsx
// Komponen induk: memegang state transaksi (disimpan di localStorage).
import Kartu from "./Kartu";
import FormTransaksi from "./FormTransaksi";
import DaftarTransaksi from "./DaftarTransaksi";
import RingkasanSaldo from "./RingkasanSaldo";
import { useTransaksi } from "@/lib/penyimpananTransaksi";

export default function AplikasiKeuangan() {
  const { daftarTransaksi, simpanTransaksi, dimuat } = useTransaksi();

  // Menambah transaksi (immutable: spread)
  const tambahTransaksi = (transaksiBaru) => {
    simpanTransaksi([...daftarTransaksi, transaksiBaru]);
  };

  // Menghapus transaksi (immutable: filter)
  const hapusTransaksi = (id) => {
    simpanTransaksi(daftarTransaksi.filter((t) => t.id !== id));
  };

  return (
    <div className="wadah">
      <h1 className="judul">My Money Tracker - pengetesan merge konflik</h1>
      <p className="subjudul">
        Catatan keuangan pribadi, tersimpan otomatis di browser.
      </p>

      <RingkasanSaldo daftarTransaksi={daftarTransaksi} />

      <Kartu judul="Tambah Transaksi">
        <FormTransaksi onTambah={tambahTransaksi} />
      </Kartu>

      <Kartu judul="Daftar Transaksi">
        <DaftarTransaksi
          daftarTransaksi={daftarTransaksi}
          onHapus={hapusTransaksi}
          dimuat={dimuat}
        />
      </Kartu>
    </div>
  );
}
