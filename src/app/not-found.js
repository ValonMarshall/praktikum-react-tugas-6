// src/app/not-found.js
// Tampil otomatis untuk URL yang tidak terdaftar (404).
import Link from "next/link";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <div className="wadah">
      <section className="kartu">
        <h2>404 - Halaman tidak ditemukan</h2>
        <p className="kosong">Alamat yang Anda buka tidak terdaftar di aplikasi ini.</p>
        <Link className="tombol tautan-tombol" href="/">
          Kembali ke beranda
        </Link>
      </section>
    </div>
  );
}
