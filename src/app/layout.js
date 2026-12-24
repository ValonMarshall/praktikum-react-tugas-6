// src/app/layout.js
// Root Layout: membungkus seluruh halaman aplikasi.
import "./globals.css";

export const metadata = {
  title: "My Money Tracker - Lite",
  description:
    "Catatan keuangan pribadi sederhana: catat pemasukan dan pengeluaran, data tersimpan otomatis di browser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
