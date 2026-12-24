"use client";
// src/components/FormTransaksi.jsx
// Formulir tambah transaksi (Iterasi 1 pada PRD.md).
import { useState } from "react";

const BATAS_KARAKTER = 60;

export default function FormTransaksi({ onTambah }) {
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState("");
  const [jenis, setJenis] = useState("pemasukan");

  // Nilai input selalu berupa teks -> ubah ke angka dengan Number() sebelum divalidasi
  const angka = Number(nominal);
  const keteranganTerlaluPanjang = keterangan.length > BATAS_KARAKTER;
  const nominalSalah = nominal !== "" && !(angka > 0);
  const tidakValid =
    keterangan.trim() === "" ||
    keteranganTerlaluPanjang ||
    nominal === "" ||
    nominalSalah;

  const tanganiKirim = (event) => {
    event.preventDefault();
    if (tidakValid) return;
    onTambah({
      id: Date.now(),
      keterangan: keterangan.trim(),
      nominal: angka,
      jenis,
    });
    setKeterangan("");
    setNominal("");
    setJenis("pemasukan");
  };

  return (
    <form className="form" onSubmit={tanganiKirim}>
      <input
        className="input"
        type="text"
        placeholder="Keterangan, contoh: Gaji, Makan siang (maks. 60 karakter)"
        value={keterangan}
        onChange={(e) => setKeterangan(e.target.value)}
      />

      <div className="baris">
        <input
          className="input"
          type="number"
          placeholder="Nominal (Rp)"
          value={nominal}
          onChange={(e) => setNominal(e.target.value)}
        />

        <select
          className="input"
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>

        <button className="tombol" type="submit" disabled={tidakValid}>
          Simpan
        </button>
      </div>

      {keteranganTerlaluPanjang && (
        <p className="galat">
          Keterangan maksimal {BATAS_KARAKTER} karakter ({keterangan.length}/
          {BATAS_KARAKTER}).
        </p>
      )}
      {nominalSalah && (
        <p className="galat">Nominal harus berupa angka lebih dari 0.</p>
      )}
    </form>
  );
}
