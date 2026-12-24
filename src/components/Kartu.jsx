// src/components/Kartu.jsx
// Komponen pembungkus: kotak putih berjudul yang dipakai semua bagian halaman.
export default function Kartu({ judul, children }) {
  return (
    <section className="kartu">
      <h2>{judul}</h2>
      {children}
    </section>
  );
}
