// src/app/page.js
// Halaman utama (route "/"). Server Component yang hanya memasang
// Client Component AplikasiKeuangan (tempat state & localStorage berada).
import AplikasiKeuangan from "@/components/AplikasiKeuangan";

export default function Beranda() {
  return <AplikasiKeuangan />;
}
