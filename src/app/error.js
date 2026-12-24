"use client";
// src/app/error.js
// Error Boundary: wajib Client Component. Menangkap galat saat render.

export default function Galat({ error, reset }) {
  return (
    <div className="wadah">
      <section className="kartu">
        <h2>Terjadi kesalahan</h2>
        <p className="galat">{error.message || "Galat tidak diketahui."}</p>
        <button type="button" className="tombol" onClick={() => reset()}>
          Coba lagi
        </button>
      </section>
    </div>
  );
}
