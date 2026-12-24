// src/lib/penyimpananTransaksi.js
// Hook penyimpanan data transaksi di localStorage yang aman untuk Next.js.
// Next.js merender komponen lebih dulu di server (tidak ada localStorage di sana),
// sehingga data tidak boleh dibaca langsung di useState awal. useSyncExternalStore
// memakai nilai server ("[]") saat hydration, lalu beralih ke nilai localStorage
// di browser tanpa galat hydration mismatch.
import { useCallback, useMemo, useSyncExternalStore } from "react";

export const KUNCI_PENYIMPANAN = "catatan-keuangan";

const pendengar = new Set();

function berlangganan(callback) {
  pendengar.add(callback);
  window.addEventListener("storage", callback); // sinkron antar tab
  return () => {
    pendengar.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function ambilSnapshotBrowser() {
  try {
    return localStorage.getItem(KUNCI_PENYIMPANAN) ?? "[]";
  } catch {
    return "[]";
  }
}

const ambilSnapshotServer = () => "[]";

// Penanda "sudah berjalan di browser": false di server & saat hydration, true sesudahnya.
const tanpaLangganan = () => () => {};

export function useTransaksi() {
  const mentah = useSyncExternalStore(
    berlangganan,
    ambilSnapshotBrowser,
    ambilSnapshotServer,
  );
  const dimuat = useSyncExternalStore(
    tanpaLangganan,
    () => true,
    () => false,
  );

  const daftarTransaksi = useMemo(() => {
    try {
      const data = JSON.parse(mentah);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }, [mentah]);

  const simpanTransaksi = useCallback((daftarBaru) => {
    try {
      localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(daftarBaru));
    } catch {
      // penyimpanan penuh / diblokir: abaikan, tampilan tetap berjalan
    }
    pendengar.forEach((callback) => callback());
  }, []);

  return { daftarTransaksi, simpanTransaksi, dimuat };
}
